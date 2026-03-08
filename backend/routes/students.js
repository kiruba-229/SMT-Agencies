const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// @route   GET api/students
// @desc    Get all students
// @access  Public
router.get('/', async (req, res) => {
  try {
    const students = await Student.find()
      .populate('advisor', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(students);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/students/:id
// @desc    Get a student by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('advisor', 'name email');
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    res.json(student);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/students
// @desc    Create a new student
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, course, totalFees } = req.body;

    // Check if student already exists
    let student = await Student.findOne({ email });
    if (student) {
      return res.status(400).json({ message: 'Student with this email already exists' });
    }

    // Create new student
    student = new Student({
      firstName,
      lastName,
      email,
      phone,
      course,
      totalFees
    });

    await student.save();

    res.status(201).json({
      message: 'Student created successfully',
      student
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT api/students/:id
// @desc    Update a student
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, course, status, advisor, feesPaid, totalFees } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, email, phone, course, status, advisor, feesPaid, totalFees },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({
      message: 'Student updated successfully',
      student
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE api/students/:id
// @desc    Delete a student
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;