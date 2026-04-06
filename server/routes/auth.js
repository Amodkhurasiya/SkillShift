const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { signup, signin, verifyEmail, resendVerification, getMe } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/signin', signin);
router.get('/verify/:token', verifyEmail);
router.post('/resend-verification', resendVerification);
router.get('/me', auth, getMe);

module.exports = router;
