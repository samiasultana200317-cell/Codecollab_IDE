// firebaseAdmin.js
// Initializes the Firebase Admin SDK so the backend can:
//  1. Verify ID tokens sent from the React frontend (Firebase Auth)
//  2. Read/write Firestore directly with elevated (server) privileges
//
// The frontend uses the Firebase client SDK to sign users in and gets an
// ID token. That token is sent in the Authorization header on every request.
// This file's job is just to set up the admin connection - the actual
// verification happens in middleware/authMiddleware.js

const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // .env stores the key with literal \n characters, so we convert them
      // back into real newlines here.
      privateKey: process.env.FIREBASE_PRIVATE_KEY
        ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
        : undefined,
    }),
  });
}

const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };
