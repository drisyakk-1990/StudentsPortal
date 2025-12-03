import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        enrollmentNo: '',
        registerNo: '',
        admissionMode: '',
        courseApplied: '',
        university: '',
        gender: '',
        name: '',
        aadhaarNo: '',
        permanentAddress: '',
        presentAddress: '',
        email: '',
        phone: '',
        dateOfBirth: ''
    });
    const [sameAddress, setSameAddress] = useState(false);
    const [message, setMessage] = useState('');
    const [showForm, setShowForm] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/students');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'permanentAddress' && sameAddress) {
            setFormData(prev => ({ ...prev, presentAddress: value }));
        }
    };

    const handleSameAddressChange = (e) => {
        const checked = e.target.checked;
        setSameAddress(checked);
        if (checked) {
            setFormData(prev => ({ ...prev, presentAddress: prev.permanentAddress }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/students', formData);
            setMessage('Student added successfully and verification email sent!');
            setFormData({
                enrollmentNo: '',
                registerNo: '',
                admissionMode: '',
                courseApplied: '',
                university: '',
                gender: '',
                name: '',
                aadhaarNo: '',
                permanentAddress: '',
                presentAddress: '',
                email: '',
                phone: '',
                dateOfBirth: ''
            });
            setSameAddress(false);
            fetchStudents();
            setTimeout(() => setMessage(''), 5000);
        } catch (error) {
            setMessage('Error: ' + (error.response?.data?.error || error.message));
            setTimeout(() => setMessage(''), 5000);
        }
    };

    const sendCredentials = async (studentId) => {
        try {
            await axios.post('http://localhost:3000/api/admin/send-credentials', { studentId });
            alert('Credentials sent to student!');
        } catch (error) {
            alert('Error sending credentials');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
            {/* Top Navigation Bar */}
            <div className="bg-gradient-to-r from-cyan-600 to-blue-600 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center">
                            <div className="bg-white rounded-lg p-2 mr-3">
                                <span className="text-2xl">🎓</span>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">Alan's Academy</h1>
                                <p className="text-cyan-100 text-sm">Admin Portal</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="bg-white text-cyan-700 px-6 py-2 rounded-lg hover:bg-gray-100 transition duration-200 font-semibold shadow-md"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tab Navigation */}
                <div className="bg-white rounded-lg shadow-md mb-6">
                    <div className="flex border-b">
                        <button
                            onClick={() => setShowForm(true)}
                            className={`flex-1 py-4 px-6 font-semibold transition-all ${showForm
                                ? 'border-b-4 border-cyan-600 text-cyan-700 bg-cyan-50'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            📝 Add Students
                        </button>
                        <button
                            onClick={() => setShowForm(false)}
                            className={`flex-1 py-4 px-6 font-semibold transition-all ${!showForm
                                ? 'border-b-4 border-cyan-600 text-cyan-700 bg-cyan-50'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            👥 Students ({students.length})
                        </button>
                    </div>
                </div>

                {/* Alert Message */}
                {message && (
                    <div className={`mb-6 p-4 rounded-lg ${message.includes('Error')
                        ? 'bg-red-100 border-l-4 border-red-500 text-red-700'
                        : 'bg-green-100 border-l-4 border-green-500 text-green-700'
                        }`}>
                        <p className="font-semibold">{message}</p>
                    </div>
                )}

                {/* Content Area */}
                {showForm ? (
                    <div className="bg-white rounded-lg shadow-md">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-4 rounded-t-lg">
                            <h2 className="text-xl font-bold">📋 Student Application Form</h2>
                            <p className="text-cyan-100 text-sm mt-1">Fill in all required fields marked with *</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Auto-generation Note */}
                                <div className="flex items-center justify-center md:justify-end text-sm text-gray-500 font-medium italic leading-tight">
                                    Admission number automatically<br />generated by after save
                                </div>

                                {/* Enrollment No */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Enrollment No
                                    </label>
                                    <input
                                        name="enrollmentNo"
                                        value={formData.enrollmentNo}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        placeholder="Auto-generated"
                                    />
                                </div>

                                {/* Register No */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Register No
                                    </label>
                                    <input
                                        name="registerNo"
                                        value={formData.registerNo}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        placeholder="Enter register number"
                                    />
                                </div>

                                {/* Admission Mode */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Admission Mode <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="admissionMode"
                                        value={formData.admissionMode}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition bg-white"
                                        required
                                    >
                                        <option value="">Select One</option>
                                        <option value="Distance">Distance</option>
                                        <option value="Regular">Regular</option>
                                    </select>
                                </div>

                                {/* Course Applied */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Course Applied <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="courseApplied"
                                        value={formData.courseApplied}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition bg-white"
                                        required
                                    >
                                        <option value="">Select One</option>
                                        <option value="BCA">BCA</option>
                                        <option value="BBA">BBA</option>
                                        <option value="BTech">BTech</option>
                                        <option value="Bcom">Bcom</option>
                                        <option value="Bsc">Bsc</option>
                                    </select>
                                </div>

                                {/* University */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        University/Board <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="university"
                                        value={formData.university}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition bg-white"
                                        required
                                    >
                                        <option value="">Select One</option>
                                        <option value="IGNU">IGNU</option>
                                        <option value="ANNAMALAI UNIVERSITY">ANNAMALAI UNIVERSITY</option>
                                    </select>
                                </div>

                                {/* Gender */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Gender <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition bg-white"
                                        required
                                    >
                                        <option value="">Select One</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>

                                {/* Student Name */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Student Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        required
                                        placeholder="Enter full name"
                                    />
                                </div>

                                {/* Aadhaar No */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Aadhaar No <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="aadhaarNo"
                                        value={formData.aadhaarNo}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        required
                                        maxLength="12"
                                        pattern="[0-9]{12}"
                                        placeholder="12 digit number"
                                    />
                                </div>

                                {/* Date of Birth */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Date of Birth <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="dateOfBirth"
                                        type="date"
                                        value={formData.dateOfBirth}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        required
                                        placeholder="student@example.com"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Phone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        name="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        required
                                        placeholder="+91 1234567890"
                                    />
                                </div>

                                {/* Permanent Address */}
                                <div className="md:col-span-2 lg:col-span-3">
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Permanent Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="permanentAddress"
                                        value={formData.permanentAddress}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        rows="2"
                                        required
                                        placeholder="Enter permanent address"
                                    />
                                </div>

                                {/* Same as Permanent Address */}
                                <div className="md:col-span-2 lg:col-span-3">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={sameAddress}
                                            onChange={handleSameAddressChange}
                                            className="w-5 h-5 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
                                        />
                                        <span className="ml-3 text-gray-700 font-semibold">Same as Permanent Address</span>
                                    </label>
                                </div>

                                {/* Present Address */}
                                <div className="md:col-span-2 lg:col-span-3">
                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                        Present Address <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name="presentAddress"
                                        value={formData.presentAddress}
                                        onChange={handleInputChange}
                                        className="w-full border-2 border-gray-300 p-3 rounded-lg focus:border-cyan-500 focus:outline-none transition"
                                        rows="2"
                                        required
                                        placeholder="Enter present address"
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end">
                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition duration-200 font-bold text-lg shadow-lg"
                                >
                                    ✓ Add Student
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow-md">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-4 rounded-t-lg">
                            <h2 className="text-xl font-bold">👥 Registered Students</h2>
                            <p className="text-cyan-100 text-sm mt-1">Total: {students.length} students</p>
                        </div>
                        <div className="p-6">
                            {students.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    <p className="text-6xl mb-4">📭</p>
                                    <p className="text-xl">No students registered yet</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {students.map(student => (
                                        <div key={student.id} className="border-2 border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow duration-200">
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="bg-cyan-100 rounded-full p-3">
                                                    <span className="text-2xl">👤</span>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${student.isVerified
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {student.isVerified ? '✓ Verified' : '⏳ Pending'}
                                                </span>
                                            </div>
                                            <h3 className="font-bold text-lg text-gray-800 mb-2">{student.name}</h3>
                                            <div className="space-y-1 text-sm text-gray-600 mb-4">
                                                <p><strong>Email:</strong> {student.email}</p>
                                                <p><strong>Course:</strong> {student.courseApplied}</p>
                                                <p><strong>University:</strong> {student.university}</p>
                                                <p><strong>Mode:</strong> {student.admissionMode}</p>
                                            </div>
                                            <button
                                                onClick={() => sendCredentials(student.id)}
                                                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200 font-semibold"
                                            >
                                                📧 Send Credentials
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
