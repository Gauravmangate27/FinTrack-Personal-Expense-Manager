module.exports = (sequelize, DataTypes) => {
    const Expense = sequelize.define('Expense', {
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        amount: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
            validate: { min: 0 }
        },
        category: {
            type: DataTypes.ENUM,
            values: ['Food', 'Transportation', 'Housing', 'Utilities', 'Entertainment', 'Healthcare', 'Shopping', 'Others'],
            allowNull: false,
        },
        date: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        timestamps: true,
    });

    return Expense;
};