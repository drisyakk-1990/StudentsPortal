require('dotenv').config();
const axios = require('axios');
(async () => {
    try {
        const res = await axios.post('http://localhost:3000/api/students', {
            enrollmentNo: 'EN123',
            registerNo: 'RG456',
            admissionMode: 'Regular',
            courseApplied: 'Computer Science',
            university: 'ABC University',
            gender: 'Male',
            name: 'Amith Test',
            aadhaarNo: '123456789012',
            permanentAddress: '123 Main St',
            presentAddress: '123 Main St',
            email: 'amith@mailinator.com',
            phone: '9876543210',
            dateOfBirth: '2000-01-01'
        });
        console.log('Response:', res.data);
    } catch (e) {
        console.error('Error:', e.response?.data || e.message);
    }
})();
