const mongoose = require('mongoose');

const salesOrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  shopId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Shop',
    required: [true, 'Shop is required']
  },
  shopName: {
    type: String,
    required: true
  },
  agent: {
    type: String,
    required: [true, 'Agent/Salesperson is required'],
    trim: true
  },
  orderDate: {
    type: Date,
    required: [true, 'Order date is required'],
    default: Date.now
  },
  products: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productName: String,
    productSKU: String,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: Number,
    totalPrice: Number,
    notes: String
  }],
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  discountType: {
    type: String,
    enum: ['Fixed', 'Percentage'],
    default: 'Fixed'
  },
  tax: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    default: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  orderStatus: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Dispatched', 'In Transit', 'Delivered', 'Cancelled', 'Returned'],
    default: 'Pending'
  },
  deliveryDate: {
    type: Date
  },
  expectedDeliveryDate: {
    type: Date
  },
  actualDeliveryDate: {
    type: Date
  },
  deliveryAddress: {
    type: String
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Partial', 'Paid', 'Overdue'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Check', 'Bank Transfer', 'Card', 'Credit'],
    default: 'Cash'
  },
  paidAmount: {
    type: Number,
    default: 0
  },
  paymentDate: {
    type: Date
  },
  invoiceNumber: {
    type: String,
    trim: true
  },
  invoicePath: {
    type: String
  },
  trackingNumber: {
    type: String,
    trim: true
  },
  deliveryNotes: {
    type: String,
    trim: true
  },
  returnReason: {
    type: String,
    trim: true
  },
  returnedQuantity: {
    type: Number,
    default: 0
  },
  internalNotes: {
    type: String,
    trim: true
  },
  attachments: {
    type: [String],
    default: []
  },
  createdBy: {
    type: String,
    trim: true
  },
  updatedBy: {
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

// Pre-save hook to auto-generate order number
salesOrderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('SalesOrder').countDocuments();
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    this.orderNumber = `ORD-${year}${month}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('SalesOrder', salesOrderSchema);
