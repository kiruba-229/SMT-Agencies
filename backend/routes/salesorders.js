const express = require('express');
const router = express.Router();
const SalesOrder = require('../models/SalesOrder');

// Create sales order
router.post('/', async (req, res) => {
  try {
    const newOrder = new SalesOrder(req.body);
    const savedOrder = await newOrder.save();
    res.status(201).json({
      success: true,
      message: 'Sales order created successfully',
      data: savedOrder
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get all sales orders
router.get('/', async (req, res) => {
  try {
    const { status, paymentStatus, shopId, agent } = req.query;
    const filter = {};
    
    if (status) filter.orderStatus = status;
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (shopId) filter.shopId = shopId;
    if (agent) filter.agent = agent;

    const orders = await SalesOrder.find(filter).sort({ createdAt: -1 }).populate('shopId');
    res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get sales order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await SalesOrder.findById(req.params.id).populate('shopId');
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Sales order not found'
      });
    }
    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update sales order
router.put('/:id', async (req, res) => {
  try {
    const order = await SalesOrder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Sales order not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Sales order updated successfully',
      data: order
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Delete sales order
router.delete('/:id', async (req, res) => {
  try {
    const order = await SalesOrder.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Sales order not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Sales order deleted successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get sales analytics
router.get('/analytics/summary', async (req, res) => {
  try {
    const totalOrders = await SalesOrder.countDocuments();
    const totalRevenue = await SalesOrder.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const pendingOrders = await SalesOrder.countDocuments({ orderStatus: 'Pending' });
    const deliveredOrders = await SalesOrder.countDocuments({ orderStatus: 'Delivered' });
    const unpaidOrders = await SalesOrder.countDocuments({ paymentStatus: { $in: ['Pending', 'Partial', 'Overdue'] } });

    res.status(200).json({
      success: true,
      data: {
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        pendingOrders,
        deliveredOrders,
        unpaidOrders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
