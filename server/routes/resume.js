const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadResume } = require('../controllers/resumeController');
const auth = require('../middleware/auth');

// Memory storage for immediate parsing
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// @route   POST api/resume/upload
// @desc    Upload resume and extract text
// @access  Private (or Public if we allow trying without login, but User said "student can login... and submit resume")
router.post('/upload', auth, upload.single('resume'), uploadResume);

module.exports = router;
