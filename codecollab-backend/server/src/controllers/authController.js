// authController.js
// Firebase Auth handles the actual sign-in/sign-up on the FRONTEND
// (createUserWithEmailAndPassword, signInWithEmailAndPassword, etc).
// This backend's job is just to:
//   1. Receive the verified token (done by authMiddleware before we get here)
//   2. Create/update a matching "users" document in Firestore
//   3. Return that user's profile to the frontend

const { db } = require('../config/firebaseAdmin');
const { COLLECTIONS } = require('../models/firestoreSchema');
const admin = require('firebase-admin');

// POST /api/auth/sync
// Call this right after login/register on the frontend, once you have the
// Firebase ID token. It creates the Firestore user doc on first login,
// or just returns the existing profile on subsequent logins.
async function syncUser(req, res) {
  try {
    const { uid, email, name } = req.user; // set by authMiddleware
    const userRef = db.collection(COLLECTIONS.USERS).doc(uid);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      const newUser = {
        userId: uid,
        name: name || email.split('@')[0],
        email,
        role: 'free',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      };
      await userRef.set(newUser);
      return res.status(201).json({ user: newUser, isNewUser: true });
    }

    return res.status(200).json({ user: userDoc.data(), isNewUser: false });
  } catch (err) {
    console.error('syncUser error:', err);
    res.status(500).json({ error: 'Failed to sync user profile.' });
  }
}

// GET /api/auth/me
// Returns the currently logged-in user's profile (useful for Dashboard/Settings pages)
async function getMe(req, res) {
  try {
    const { uid } = req.user;
    const userDoc = await db.collection(COLLECTIONS.USERS).doc(uid).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User profile not found. Call /api/auth/sync first.' });
    }

    res.status(200).json({ user: userDoc.data() });
  } catch (err) {
    console.error('getMe error:', err);
    res.status(500).json({ error: 'Failed to fetch user profile.' });
  }
}

module.exports = { syncUser, getMe };
