const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  projectName: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [150, 'Project name cannot exceed 150 characters']
  },
  clientName: {
    type: String,
    required: [true, 'Client name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['Training', 'Consulting', 'Development', 'Marketing', 'Research', 'Other']
  },
  budget: {
    type: Number,
    required: [true, 'Budget is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  projectManager: {
    type: String,
    required: [true, 'Project manager is required'],
    trim: true
  },
  teamMembers: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ['Planning', 'Active', 'On-Hold', 'Completed', 'Cancelled'],
    default: 'Planning'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  deliverables: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  attachments: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);
