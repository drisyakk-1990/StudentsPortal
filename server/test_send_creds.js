const axios = require('axios');

(async () => {
    try {
        // First get all students to find a valid ID
        console.log('Fetching students...');
        const studentsRes = await axios.get('http://localhost:3000/api/students');
        const students = studentsRes.data;

        if (students.length === 0) {
            console.log('No students found.');
            return;
        }

        const studentId = students[0].id;
        console.log(`Found ${students.length} students. Testing with Student ID: ${studentId}`);

        // Now send credentials
        console.log('Sending credentials...');
        const res = await axios.post('http://localhost:3000/api/admin/send-credentials', {
            studentId: studentId
        });
        console.log('Response:', res.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
})();
