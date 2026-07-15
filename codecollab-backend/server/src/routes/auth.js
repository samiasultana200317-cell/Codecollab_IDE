const express = require('express');
const router = express.Router();
const { verifyFirebaseToken } = require('../middleware/authMiddleware');
const { syncUser, getMe } = require('../controllers/authController');

// All auth routes require a valid Firebase ID token
router.post('/sync', verifyFirebaseToken, syncUser);
router.get('/me', verifyFirebaseToken, getMe);

module.exports = router;
