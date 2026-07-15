// authMiddleware.js
// Protects routes by verifying the Firebase ID token sent from the frontend.
//
// Frontend usage (in your React app, e.g. an axios/fetch wrapper):
//   const token = await firebase.auth().currentUser.getIdToken();
//   fetch(url, { headers: { Authorization: `Bearer ${token}` } })
//
// If the token is valid, we attach the decoded user info to req.user
// so every controller downstream knows exactly who is making the request.

const { auth } = require('../config/firebaseAdmin');

async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ error: 'No auth token provided.' });
  }

  try {
    const decodedToken = await auth.verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      name: decodedToken.name || null,
    };
    next();
  } catch (err) {
    console.error('Token verification failed:', err.message);
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

module.exports = { verifyFirebaseToken };
