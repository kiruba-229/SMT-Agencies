const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    trim: true
  },
  duration: {
    type: String,
    required: [true, 'Course duration is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Course price is required']
  },
  category: {
    type: String,
    required: [true, 'Course category is required'],
    trim: true
  },
  instructor: {
    type: String,
    required: [true, 'Instructor name is required'],
    trim: true
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  maxStudents: {
    type: Number,
    default: 30
  },
  currentStudents: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'upcoming', 'completed'],
    default: 'active'
  },
  syllabus: [{
    week: Number,
    topic: String,
    materials: [String]
  }],
  prerequisites: [String],
  learningOutcomes: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);