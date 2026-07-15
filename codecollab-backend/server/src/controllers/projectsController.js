// projectsController.js
// Handles project creation, listing, fetching, updating, and deletion.
// A "project" is a workspace that shows up on the Dashboard page and
// opens into the IDE page.

const { db } = require('../config/firebaseAdmin');
const { COLLECTIONS } = require('../models/firestoreSchema');
const admin = require('firebase-admin');

// POST /api/projects
// Creates a new project and makes the creator its "owner" collaborator.
async function createProject(req, res) {
  try {
    const { uid } = req.user;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required.' });
    }

    const projectRef = db.collection(COLLECTIONS.PROJECTS).doc();
    const now = admin.firestore.FieldValue.serverTimestamp();

    const newProject = {
      projectId: projectRef.id,
      name,
      description: description || '',
      ownerId: uid,
      createdAt: now,
      updatedAt: now,
    };

    await projectRef.set(newProject);

    // Automatically add the owner as a collaborator with "owner" role
    const collabRef = db.collection(COLLECTIONS.COLLABORATORS).doc();
    await collabRef.set({
      collaboratorId: collabRef.id,
      projectId: projectRef.id,
      userId: uid,
      role: 'owner',
      joinedAt: now,
    });

    res.status(201).json({ project: newProject });
  } catch (err) {
    console.error('createProject error:', err);
    res.status(500).json({ error: 'Failed to create project.' });
  }
}

// GET /api/projects
// Lists all projects the logged-in user owns OR collaborates on (for Dashboard page).
async function listProjects(req, res) {
  try {
    const { uid } = req.user;

    // Find every collaborator record for this user
    const collabSnap = await db
      .collection(COLLECTIONS.COLLABORATORS)
      .where('userId', '==', uid)
      .get();

    const projectIds = collabSnap.docs.map((doc) => doc.data().projectId);

    if (projectIds.length === 0) {
      return res.status(200).json({ projects: [] });
    }

    // Firestore 'in' queries max out at 30 - fine for a student project scale
    const projectsSnap = await db
      .collection(COLLECTIONS.PROJECTS)
      .where('projectId', 'in', projectIds.slice(0, 30))
      .get();

    const projects = projectsSnap.docs.map((doc) => doc.data());
    res.status(200).json({ projects });
  } catch (err) {
    console.error('listProjects error:', err);
    res.status(500).json({ error: 'Failed to list projects.' });
  }
}

// GET /api/projects/:projectId
async function getProject(req, res) {
  try {
    const { projectId } = req.params;
    const doc = await db.collection(COLLECTIONS.PROJECTS).doc(projectId).get();

    if (!doc.exists) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    res.status(200).json({ project: doc.data() });
  } catch (err) {
    console.error('getProject error:', err);
    res.status(500).json({ error: 'Failed to fetch project.' });
  }
}

// PUT /api/projects/:projectId
async function updateProject(req, res) {
  try {
    const { projectId } = req.params;
    const { name, description } = req.body;

    const updates = { updatedAt: admin.firestore.FieldValue.serverTimestamp() };
    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;

    await db.collection(COLLECTIONS.PROJECTS).doc(projectId).update(updates);
    res.status(200).json({ message: 'Project updated.' });
  } catch (err) {
    console.error('updateProject error:', err);
    res.status(500).json({ error: 'Failed to update project.' });
  }
}

// DELETE /api/projects/:projectId
async function deleteProject(req, res) {
  try {
    const { projectId } = req.params;
    await db.collection(COLLECTIONS.PROJECTS).doc(projectId).delete();
    res.status(200).json({ message: 'Project deleted.' });
  } catch (err) {
    console.error('deleteProject error:', err);
    res.status(500).json({ error: 'Failed to delete project.' });
  }
}

module.exports = {
  createProject,
  listProjects,
  getProject,
  updateProject,
  deleteProject,
};
