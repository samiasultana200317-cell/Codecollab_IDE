const express = require('express');
const router = express.Router();
const { verifyFirebaseToken } = require('../middleware/authMiddleware');
const {
  createFile,
  listFilesByProject,
  getFile,
  saveFile,
  deleteFile,
} = require('../controllers/filesController');

router.use(verifyFirebaseToken);

router.post('/', createFile);
router.get('/project/:projectId', listFilesByProject);
router.get('/:fileId', getFile);
router.put('/:fileId', saveFile); // the core Save-and-Sync endpoint
router.delete('/:fileId', deleteFile);

module.exports = router;
