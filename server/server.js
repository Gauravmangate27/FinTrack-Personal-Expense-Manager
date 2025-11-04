require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expenses');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Sequelize (MySQL) Connection
const start = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        console.log('Connected to MySQL via Sequelize');

        // Error handling middleware
        app.use((err, req, res, next) => {
            console.error(err.stack);
            res.status(500).json({ message: 'Something went wrong!' });
        });

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error('MySQL connection error:', err);
        process.exit(1);
    }
};

start();