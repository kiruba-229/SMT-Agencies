const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  productSKU: {
    type: String,
    required: [true, 'Product SKU is required'],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Beverages', 'Confectionery', 'Dairy', 'Culinary', 'Nutrition', 'Other']
  },
  description: {
    type: String,
    trim: true
  },
  unitPrice: {
    type: Number,
    required: [true, 'Unit price is required'],
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  packSize: {
    type: String,
    required: true
  },
  unitOfMeasure: {
    type: String,
    enum: ['Piece', 'Box', 'Case', 'kg', 'Liter', 'Pack'],
    default: 'Box'
  },
  minStockLevel: {
    type: Number,
    default: 10
  },
  image: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['Active', 'Discontinued', 'Inactive'],
    default: 'Active'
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

module.exports = mongoose.model('Product', productSchema);
