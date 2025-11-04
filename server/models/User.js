const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { isEmail: true }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    }, {
        timestamps: true,
    });

    User.beforeCreate(async (user, options) => {
        if (user.password) {
            user.password = await bcrypt.hash(user.password, 8);
        }
    });

    User.beforeUpdate(async (user, options) => {
        if (user.changed('password')) {
            user.password = await bcrypt.hash(user.password, 8);
        }
    });

    User.prototype.comparePassword = async function(password) {
        return bcrypt.compare(password, this.password);
    };

    return User;
};