const express = require('express');
const router = express.Router();
const { generateTest, submitTest, getHistory, getTestById } = require('../controllers/testController');
const auth = require('../middleware/auth');

router.post('/generate', auth, generateTest);
router.post('/submit', auth, submitTest);
router.get('/history', auth, getHistory);
router.get('/:id', auth, getTestById);

module.exports = router;
