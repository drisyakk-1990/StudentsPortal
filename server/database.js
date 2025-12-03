const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// Initialize Sequelize with SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.sqlite'),
    logging: false
});

// Define User Model (Admin and Student logins)
const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('admin', 'student'),
        defaultValue: 'student'
    }
});

// Define Student Model (Details)
const Student = sequelize.define('Student', {
    enrollmentNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    registerNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    admissionMode: {
        type: DataTypes.ENUM('Distance', 'Regular'),
        allowNull: false
    },
    courseApplied: {
        type: DataTypes.ENUM('BCA', 'BBA', 'BTech', 'Bcom', 'Bsc'),
        allowNull: false
    },
    university: {
        type: DataTypes.ENUM('IGNU', 'ANNAMALAI UNIVERSITY'),
        allowNull: false
    },
    gender: {
        type: DataTypes.ENUM('Male', 'Female'),
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    aadhaarNo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    permanentAddress: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    presentAddress: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    }
});

// Initialize Database
const initDb = async () => {
    try {
        await sequelize.sync({ force: false }); // Set force: true to reset db during dev if needed
        console.log('Database synced successfully.');

        // Create default Admin if not exists
        const adminEmail = 'admin@alansacademy.in';
        const admin = await User.findOne({ where: { email: adminEmail } });
        if (!admin) {
            await User.create({
                name: 'Admin',
                email: adminEmail,
                password: 'admin', // Default password
                role: 'admin'
            });
            console.log('Default Admin created: admin@alansacademy.in / admin');
        }
    } catch (error) {
        console.error('Database sync failed:', error);
    }
};

module.exports = { sequelize, User, Student, initDb };
