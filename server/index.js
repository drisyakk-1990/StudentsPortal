const express = require('express');
const cors = require('cors');
const { initDb, User, Student } = require('./database');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Email Configuration
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Send Email Function
const sendEmail = async (to, subject, text) => {
    console.log(`[Email Service] Initiating email to: ${to}`);

    // Check if credentials exist
    const hasUser = !!process.env.EMAIL_USER;
    const hasPass = !!process.env.EMAIL_PASSWORD;

    // If email credentials are not configured, use mock mode
    if (!hasUser || !hasPass) {
        console.log(`[Email Service] Missing credentials (User: ${hasUser}, Pass: ${hasPass}). Using MOCK mode.`);
        console.log(`
    ---------------------------------------------------
    [MOCK EMAIL SERVICE - Configure .env to send real emails]
    To: ${to}
    Subject: ${subject}
    Body: ${text}
    ---------------------------------------------------
    `);
        return true;
    }

    console.log(`[Email Service] Credentials found. Attempting to send via ${process.env.EMAIL_HOST || 'smtp.gmail.com'}...`);

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_FROM || 'Alan\'s Academy <noreply@alansacademy.in>',
            to,
            subject,
            text
        });
        console.log(`✓ [Email Service] Email successfully sent to ${to}`);
        return true;
    } catch (error) {
        console.error(`✗ [Email Service] Email failed to ${to}:`, error.message);
        console.error(`  [Email Service] Error details:`, error);
        return false;
    }
};

// Initialize Database
initDb();

// Routes

// Login (Admin or Student)
app.post('/api/login', async (req, res) => {
    const { email, password, role } = req.body;
    try {
        const user = await User.findOne({ where: { email, role } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // In a real app, verify password hash. Here we compare plain text for simplicity/demo.
        if (user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        res.json({ message: 'Login successful', user: { id: user.id, email: user.email, role: user.role, name: user.name } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin: Create Student
app.post('/api/students', async (req, res) => {
    const {
        enrollmentNo, registerNo, admissionMode, courseApplied, university,
        gender, name, aadhaarNo, permanentAddress, presentAddress,
        email, phone, dateOfBirth
    } = req.body;

    try {
        // Check if student already exists
        let existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Student with this email already exists' });
        }

        // Create User account for student (auto-generate password)
        const password = Math.random().toString(36).slice(-8);
        const newUser = await User.create({
            name,
            email,
            password,
            role: 'student'
        });

        // Auto-generate Enrollment No if not provided
        // Format: YYYY + 4 random digits (e.g., 20241234)
        const generatedEnrollmentNo = enrollmentNo || `${new Date().getFullYear()}${Math.floor(1000 + Math.random() * 9000)}`;

        // Create Student details
        const newStudent = await Student.create({
            userId: newUser.id,
            enrollmentNo: generatedEnrollmentNo,
            registerNo,
            admissionMode,
            courseApplied,
            university,
            gender,
            name,
            aadhaarNo,
            permanentAddress,
            presentAddress,
            email,
            phone,
            dateOfBirth,
            isVerified: false
        });

        // Send verification email
        await sendEmail(email, 'Verify your details - Alan\'s Academy',
            `Hello ${name},\n\nPlease login to verify your details.\n\nCourse: ${courseApplied}\nUniversity: ${university}\n\nLogin Credentials will be sent separately.`);

        res.json({ message: 'Student created successfully', student: newStudent });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin: Send Credentials
app.post('/api/admin/send-credentials', async (req, res) => {
    const { studentId } = req.body;
    console.log(`[Admin] Sending credentials for Student ID: ${studentId}`);
    try {
        const student = await Student.findByPk(studentId);
        if (!student) {
            console.error(`[Admin] Student not found for ID: ${studentId}`);
            return res.status(404).json({ error: 'Student not found' });
        }

        const user = await User.findByPk(student.userId);
        if (!user) {
            console.error(`[Admin] User not found for Student ID: ${studentId} (UserId: ${student.userId})`);
            return res.status(404).json({ error: 'User account not found' });
        }

        console.log(`[Admin] Found user: ${user.email}. Attempting to send email...`);
        const emailSent = await sendEmail(user.email, 'Your Login Credentials - Alan\'s Academy', `Hello ${student.name},\n\nHere are your login details:\nEmail: ${user.email}\nPassword: ${user.password}\n\nPlease login and confirm your registration.`);

        if (emailSent) {
            console.log(`[Admin] Credentials email successfully sent to ${user.email}`);
            res.json({ message: 'Credentials sent successfully' });
        } else {
            console.error(`[Admin] Failed to send credentials email to ${user.email}`);
            res.status(500).json({ error: 'Failed to send email' });
        }
    } catch (error) {
        console.error(`[Admin] Error in send-credentials:`, error);
        res.status(500).json({ error: error.message });
    }
});

// Admin: Get All Students
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.findAll();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Student: Get Details
app.get('/api/students/:id', async (req, res) => {
    try {
        // Assuming id passed is the User ID from login
        const student = await Student.findOne({ where: { userId: req.params.id } });
        if (!student) return res.status(404).json({ error: 'Student details not found' });
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Student: Confirm Details
app.post('/api/students/:id/confirm', async (req, res) => {
    try {
        const student = await Student.findOne({ where: { userId: req.params.id } });
        if (!student) return res.status(404).json({ error: 'Student details not found' });

        student.isVerified = true;
        await student.save();

        // Notify Admin
        // Assuming a fixed admin email for demo
        await sendEmail('admin@alansacademy.in', 'Student Confirmed Details', `Student ${student.name} (${student.email}) has verified and confirmed their details.`);

        res.json({ message: 'Details confirmed successfully', student });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
