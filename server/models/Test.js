const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: String,
  options: [String],
  correctAnswer: String,
  userAnswer: String, // Store user's selected answer
  type: String,
});

const testSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  resumeText: {
    type: String,
  },
  questions: [questionSchema],
  score: {
    type: Number,
    default: 0,
  },
  totalQuestions: Number,
  difficulty: String,
  topic: String, // Add topic field
  duration: Number, // Add duration field
  status: {
    type: String,
    enum: ['created', 'completed'],
    default: 'created',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Test', testSchema);
