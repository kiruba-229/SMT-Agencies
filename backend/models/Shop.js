const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
  shopName: {
    type: String,
    required: [true, 'Shop name is required'],
    trim: true,
    maxlength: [100, 'Shop name cannot exceed 100 characters']
  },
  shopCode: {
    type: String,
    required: [true, 'Shop code is required'],
    unique: true,
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Shop address is required'],
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    trim: true
  },
  zipCode: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    default: 'UAE'
  },
  ownerName: {
    type: String,
    required: true,
    trim: true
  },
  contactNumber: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  shopType: {
    type: String,
    enum: ['Retail', 'Wholesale', 'Supermarket', 'Convenience Store', 'Other'],
    default: 'Retail'
  },
  assignedAgent: {
    type: String,
    trim: true
  },
  creditLimit: {
    type: Number,
    default: 0
  },
  paymentTerms: {
    type: String,
    enum: ['Cash', 'Credit - 7 days', 'Credit - 15 days', 'Credit - 30 days'],
    default: 'Cash'
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Suspended'],
    default: 'Active'
  },
  notes: {
    type: String,
    trim: true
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

module.exports = mongoose.model('Shop', shopSchema);
