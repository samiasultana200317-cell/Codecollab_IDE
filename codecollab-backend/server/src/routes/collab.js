const express = require('express');
const router = express.Router();
const { verifyFirebaseToken } = require('../middleware/authMiddleware');
const { joinSession, leaveSession, getSession } = require('../controllers/collabController');

router.use(verifyFirebaseToken);

router.get('/:projectId', getSession);
router.post('/:projectId/join', joinSession);
router.post('/:projectId/leave', leaveSession);

module.exports = router;
