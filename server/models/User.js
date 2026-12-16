const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['seeker', 'recruiter', 'admin'], default: 'seeker' },
  isVerified: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,
  // Job Seeker specific fields
  resumeUrl: String,
  extractedSkills: [String],
  aiResumeFeedback: String,
  // Recruiter specific fields
  companyName: String,
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);