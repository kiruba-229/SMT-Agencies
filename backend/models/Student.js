const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'graduated'],
    default: 'active'
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  advisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  feesPaid: {
    type: Number,
    default: 0
  },
  totalFees: {
    type: Number,
    required: [true, 'Total fees is required']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);