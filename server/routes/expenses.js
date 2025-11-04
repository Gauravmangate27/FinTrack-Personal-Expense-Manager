const express = require('express');
const router = express.Router();
const { Expense } = require('../models');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const auth = async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
        if (!authHeader) return res.status(401).json({ message: 'Please authenticate' });
        const token = authHeader.replace('Bearer ', '');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Please authenticate' });
    }
};

// Create a new expense
router.post('/', auth, async (req, res) => {
    try {
        const expense = await Expense.create({
            description: req.body.description,
            amount: req.body.amount,
            category: req.body.category,
            date: req.body.date || new Date(),
            userId: req.userId,
        });
        res.status(201).json(expense);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all expenses for a user
router.get('/', auth, async (req, res) => {
    try {
        const expenses = await Expense.findAll({ where: { userId: req.userId }, order: [['date', 'DESC']] });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update an expense
router.patch('/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.userId } });
        if (!expense) return res.status(404).json({ message: 'Expense not found' });
        await expense.update(req.body);
        res.json(expense);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete an expense
router.delete('/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOne({ where: { id: req.params.id, userId: req.userId } });
        if (!expense) return res.status(404).json({ message: 'Expense not found' });
        await expense.destroy();
        res.json({ message: 'Expense deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;