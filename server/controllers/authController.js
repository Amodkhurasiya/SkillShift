const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sendEmail = require('../utils/sendEmail');

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Generate verification token
    const verificationToken = crypto.randomBytes(20).toString('hex');

    user = new User({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      isVerified: false
    });

    await user.save();

    // Send Verification Email
    const verifyUrl = `http://localhost:5173/verify/${verificationToken}`; 
    
    const message = `
      <h1>Email Verification</h1>
      <p>Please click the link below to verify your email address:</p>
      <a href="${verifyUrl}" clicktracking=off>${verifyUrl}</a>
    `;

    try {
        await sendEmail({
            email: user.email,
            subject: 'SkillSift - Account Verification',
            html: message,
            message: `Please verify your email: ${verifyUrl}`
        });

        res.json({ message: 'Signup success! Please check your email to verify your account.' });

    } catch (emailError) {
        console.error(emailError);
        res.status(500).json({ message: 'Signup successful but email could not be sent.' });
    }

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    // Check Verification
    if (!user.isVerified) {
        return res.status(401).json({ message: 'Please verify your email before logging in.' });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1d' },
      (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;
        const user = await User.findOne({ verificationToken: token });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        await user.save();

        res.json({ message: 'Email verified successfully! You can now login.' });

    } catch (err) {
         console.error(err.message);
         res.status(500).send('Server error');
    }
}

exports.resendVerification = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
             return res.status(404).json({ message: 'User not found' });
        }

        if (user.isVerified) {
            return res.status(400).json({ message: 'This account is already verified' });
        }

        // Generate new token
        const verificationToken = crypto.randomBytes(20).toString('hex');
        user.verificationToken = verificationToken;
        await user.save();

         // Send Verification Email
        const verifyUrl = `http://localhost:5173/verify/${verificationToken}`; 
        
        const message = `
        <h1>Email Verification - Resend</h1>
        <p>Please click the link below to verify your email address:</p>
        <a href="${verifyUrl}" clicktracking=off>${verifyUrl}</a>
        `;

        await sendEmail({
            email: user.email,
            subject: 'SkillSift - Account Verification (Resend)',
            html: message,
            message: `Please verify your email: ${verifyUrl}`
        });

        res.json({ message: 'Verification email resent.' });

    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
}

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
