const express = require('express');
const router = express.Router();
const Sales = require('../models/Sales');

// @route   GET api/sales
// @desc    Get all sales
// @access  Public
router.get('/', async (req, res) => {
  try {
    const sales = await Sales.find()
      .populate('student', 'firstName lastName email')
      .populate('createdBy', 'name email')
      .sort({ date: -1 });
    
    res.json(sales);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/sales/:id
// @desc    Get a sale by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const sale = await Sales.findById(req.params.id)
      .populate('student', 'firstName lastName email')
      .populate('createdBy', 'name email');
    
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    
    res.json(sale);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/sales
// @desc    Create a new sale
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { student, course, amount, currency, paymentMethod, transactionId, notes } = req.body;

    const sale = new Sales({
      student,
      course,
      amount,
      currency,
      paymentMethod,
      transactionId,
      notes,
      createdBy: req.user ? req.user.id : null
    });

    await sale.save();

    res.status(201).json({
      message: 'Sale created successfully',
      sale
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT api/sales/:id
// @desc    Update a sale
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const { course, amount, currency, status, paymentMethod, transactionId, notes } = req.body;

    const sale = await Sales.findByIdAndUpdate(
      req.params.id,
      { course, amount, currency, status, paymentMethod, transactionId, notes },
      { new: true, runValidators: true }
    );

    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }

    res.json({
      message: 'Sale updated successfully',
      sale
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE api/sales/:id
// @desc    Delete a sale
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const sale = await Sales.findByIdAndDelete(req.params.id);

    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }

    res.json({ message: 'Sale deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;