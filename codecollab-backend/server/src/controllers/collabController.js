// collabController.js
// Real-time collaboration in this stack works in TWO layers:
//   1. Live cursor/content sync happens FRONTEND-TO-FRONTEND via Firestore's
//      onSnapshot() listeners directly (no backend round-trip needed for that -
//      Firestore's real-time listeners handle the "sync" part for free).
//   2. This backend manages the SESSION record: who is currently active in a
//      project, so you can show "3 people online" in the IDE header, matching
//      your Real-time Collaboration sequence diagram.
//
// Frontend should still open its own Firestore listener on
// sessions/{projectId} to reflect changes instantly without polling this API.

const { db } = require('../config/firebaseAdmin');
const { COLLECTIONS } = require('../models/firestoreSchema');
const admin = require('firebase-admin');

// POST /api/collab/:projectId/join
// Called when a user opens a project in the IDE page.
async function joinSession(req, res) {
  try {
    const { uid, name } = req.user;
    const { projectId } = req.params;

    const sessionRef = db.collection(COLLECTIONS.SESSIONS).doc(projectId);
    const sessionDoc = await sessionRef.get();
    const now = admin.firestore.FieldValue.serverTimestamp();

    const activeUser = { userId: uid, name: name || 'Anonymous', joinedAt: Date.now() };

    if (!sessionDoc.exists) {
      await sessionRef.set({
        sessionId: projectId,
        projectId,
        activeUsers: [activeUser],
        startedAt: now,
        lastActivity: now,
      });
    } else {
      const existing = sessionDoc.data().activeUsers || [];
      const alreadyIn = existing.some((u) => u.userId === uid);
      const updatedUsers = alreadyIn ? existing : [...existing, activeUser];

      await sessionRef.update({
        activeUsers: updatedUsers,
        lastActivity: now,
      });
    }

    await logActivity(projectId, uid, 'joined_session');
    res.status(200).json({ message: 'Joined session.' });
  } catch (err) {
    console.error('joinSession error:', err);
    res.status(500).json({ error: 'Failed to join session.' });
  }
}

// POST /api/collab/:projectId/leave
// Called when a user closes the IDE tab / navigates away.
async function leaveSession(req, res) {
  try {
    const { uid } = req.user;
    const { projectId } = req.params;

    const sessionRef = db.collection(COLLECTIONS.SESSIONS).doc(projectId);
    const sessionDoc = await sessionRef.get();

    if (!sessionDoc.exists) {
      return res.status(200).json({ message: 'No active session to leave.' });
    }

    const existing = sessionDoc.data().activeUsers || [];
    const updatedUsers = existing.filter((u) => u.userId !== uid);

    await sessionRef.update({
      activeUsers: updatedUsers,
      lastActivity: admin.firestore.FieldValue.serverTimestamp(),
    });

    await logActivity(projectId, uid, 'left_session');
    res.status(200).json({ message: 'Left session.' });
  } catch (err) {
    console.error('leaveSession error:', err);
    res.status(500).json({ error: 'Failed to leave session.' });
  }
}

// GET /api/collab/:projectId
// Returns current active users - useful for an initial page load before
// the frontend's live Firestore listener takes over.
async function getSession(req, res) {
  try {
    const { projectId } = req.params;
    const doc = await db.collection(COLLECTIONS.SESSIONS).doc(projectId).get();

    if (!doc.exists) {
      return res.status(200).json({ session: null, activeUsers: [] });
    }

    res.status(200).json({ session: doc.data() });
  } catch (err) {
    console.error('getSession error:', err);
    res.status(500).json({ error: 'Failed to fetch session.' });
  }
}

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

module.exports = { joinSession, leaveSession, getSession };
