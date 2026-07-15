// filesController.js
// Implements the "Save-and-Sync" behavior from your File Save sequence
// diagram: the Monaco editor sends content -> backend writes to Firestore
// -> backend logs the activity -> confirmation returns to frontend.

const { db } = require('../config/firebaseAdmin');
const { COLLECTIONS } = require('../models/firestoreSchema');
const admin = require('firebase-admin');

// POST /api/files
// Creates a new file inside a project (e.g. from the file explorer "New File" button)
async function createFile(req, res) {
  try {
    const { uid } = req.user;
    const { projectId, name, path, language } = req.body;

    if (!projectId || !name || !path) {
      return res.status(400).json({ error: 'projectId, name, and path are required.' });
    }

    const fileRef = db.collection(COLLECTIONS.FILES).doc();
    const now = admin.firestore.FieldValue.serverTimestamp();

    const newFile = {
      fileId: fileRef.id,
      projectId,
      name,
      path,
      content: '',
      language: language || 'plaintext',
      updatedAt: now,
      updatedBy: uid,
    };

    await fileRef.set(newFile);
    await logActivity(projectId, uid, 'file_created');

    res.status(201).json({ file: newFile });
  } catch (err) {
    console.error('createFile error:', err);
    res.status(500).json({ error: 'Failed to create file.' });
  }
}

// GET /api/files/project/:projectId
// Lists every file that belongs to a project (populates the file explorer tree)
async function listFilesByProject(req, res) {
  try {
    const { projectId } = req.params;
    const snap = await db
      .collection(COLLECTIONS.FILES)
      .where('projectId', '==', projectId)
      .get();

    const files = snap.docs.map((doc) => doc.data());
    res.status(200).json({ files });
  } catch (err) {
    console.error('listFilesByProject error:', err);
    res.status(500).json({ error: 'Failed to list files.' });
  }
}

// GET /api/files/:fileId
// Fetches a single file's content (when a tab is opened in IDE.jsx)
async function getFile(req, res) {
  try {
    const { fileId } = req.params;
    const doc = await db.collection(COLLECTIONS.FILES).doc(fileId).get();

    if (!doc.exists) {
      return res.status(404).json({ error: 'File not found.' });
    }

    res.status(200).json({ file: doc.data() });
  } catch (err) {
    console.error('getFile error:', err);
    res.status(500).json({ error: 'Failed to fetch file.' });
  }
}

// PUT /api/files/:fileId
// The core "Save-and-Sync" endpoint - called when the user hits Ctrl+S
// or on periodic auto-save from the Monaco editor.
async function saveFile(req, res) {
  try {
    const { uid } = req.user;
    const { fileId } = req.params;
    const { content } = req.body;

    if (content === undefined) {
      return res.status(400).json({ error: 'content is required.' });
    }

    const fileRef = db.collection(COLLECTIONS.FILES).doc(fileId);
    const fileDoc = await fileRef.get();

    if (!fileDoc.exists) {
      return res.status(404).json({ error: 'File not found.' });
    }

    await fileRef.update({
      content,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedBy: uid,
    });

    await logActivity(fileDoc.data().projectId, uid, 'file_saved');

    res.status(200).json({ message: 'File saved successfully.' });
  } catch (err) {
    console.error('saveFile error:', err);
    res.status(500).json({ error: 'Failed to save file.' });
  }
}

// DELETE /api/files/:fileId
async function deleteFile(req, res) {
  try {
    const { fileId } = req.params;
    await db.collection(COLLECTIONS.FILES).doc(fileId).delete();
    res.status(200).json({ message: 'File deleted.' });
  } catch (err) {
    console.error('deleteFile error:', err);
    res.status(500).json({ error: 'Failed to delete file.' });
  }
}

// Helper - writes an entry to activityLogs. Not exported; used internally.
async function logActivity(projectId, userId, action) {
  const logRef = db.collection(COLLECTIONS.ACTIVITY_LOGS).doc();
  await logRef.set({
    logId: logRef.id,
    projectId,
    userId,
    action,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  });
}

module.exports = {
  createFile,
  listFilesByProject,
  getFile,
  saveFile,
  deleteFile,
};
