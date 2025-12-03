import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            navigate('/login');
            return;
        }
        fetchStudentDetails(user.id);
    }, [navigate]);

    const fetchStudentDetails = async (userId) => {
        try {
            const response = await axios.get(`http://localhost:3000/api/students/${userId}`);
            setStudent(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching details:', error);
            setLoading(false);
        }
    };

    const handleConfirm = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            await axios.post(`http://localhost:3000/api/students/${user.id}/confirm`);
            alert('✓ Details confirmed successfully! Admin has been notified.');
            fetchStudentDetails(user.id);
        } catch (error) {
            alert('Error confirming details. Please try again.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-600 mb-4"></div>
                    <p className="text-gray-600 text-xl">Loading your details...</p>
                </div>
            </div>
        );
    }

    if (!student) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center bg-white p-8 rounded-lg shadow-lg">
                    <p className="text-6xl mb-4">⚠️</p>
                    <p className="text-xl text-gray-800">Student details not found.</p>
                    <button
                        onClick={handleLogout}
                        className="mt-4 bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700"
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        );
    }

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
                                <p className="text-cyan-100 text-sm">Student Portal</p>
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

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Card */}
                <div className="bg-white rounded-lg shadow-lg mb-6 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6">
                        <h2 className="text-3xl font-bold text-white">Welcome, {student.name}! 👋</h2>
                        <p className="text-cyan-100 mt-2">Review your application details below</p>
                    </div>
                </div>

                {/* Verification Status */}
                {student.isVerified ? (
                    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg mb-6">
                        <div className="flex items-center">
                            <span className="text-5xl mr-4">✓</span>
                            <div>
                                <h3 className="text-2xl font-bold">Verified</h3>
                                <p className="text-green-100">You have successfully verified your details</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 rounded-lg shadow-lg mb-6">
                        <div className="flex items-center">
                            <span className="text-5xl mr-4">⏳</span>
                            <div>
                                <h3 className="text-2xl font-bold">Pending Verification</h3>
                                <p className="text-yellow-100">Please review and confirm your details below</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Student Details */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-4">
                        <h2 className="text-xl font-bold">📋 Your Application Details</h2>
                    </div>

                    <div className="p-6">
                        {/* Personal Information */}
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-cyan-500">
                                👤 Personal Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border-l-4 border-cyan-500">
                                    <p className="text-gray-600 text-sm font-semibold">Student Name</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.name}</p>
                                </div>
                                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border-l-4 border-cyan-500">
                                    <p className="text-gray-600 text-sm font-semibold">Gender</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.gender}</p>
                                </div>
                                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border-l-4 border-cyan-500">
                                    <p className="text-gray-600 text-sm font-semibold">Date of Birth</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.dateOfBirth}</p>
                                </div>
                                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border-l-4 border-cyan-500">
                                    <p className="text-gray-600 text-sm font-semibold">Aadhaar No</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.aadhaarNo}</p>
                                </div>
                            </div>
                        </div>

                        {/* Academic Information */}
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-500">
                                📚 Academic Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                                    <p className="text-gray-600 text-sm font-semibold">Enrollment No</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.enrollmentNo || 'Not Assigned'}</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                                    <p className="text-gray-600 text-sm font-semibold">Register No</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.registerNo || 'Not Assigned'}</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                                    <p className="text-gray-600 text-sm font-semibold">Course Applied</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.courseApplied}</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
                                    <p className="text-gray-600 text-sm font-semibold">Admission Mode</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.admissionMode}</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500 md:col-span-2">
                                    <p className="text-gray-600 text-sm font-semibold">University/Board</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.university}</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-green-500">
                                📞 Contact Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500">
                                    <p className="text-gray-600 text-sm font-semibold">Email</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.email}</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500">
                                    <p className="text-gray-600 text-sm font-semibold">Phone</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.phone}</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500 md:col-span-2">
                                    <p className="text-gray-600 text-sm font-semibold">Permanent Address</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.permanentAddress}</p>
                                </div>
                                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500 md:col-span-2">
                                    <p className="text-gray-600 text-sm font-semibold">Present Address</p>
                                    <p className="text-lg font-bold text-gray-800 mt-1">{student.presentAddress}</p>
                                </div>
                            </div>
                        </div>

                        {/* Confirmation Button */}
                        {!student.isVerified && (
                            <div className="mt-8 p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-300">
                                <p className="text-gray-700 mb-4 text-center">
                                    ⚠️ Please verify all the details above. Once you confirm, the admin will be notified.
                                </p>
                                <button
                                    onClick={handleConfirm}
                                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 rounded-lg hover:from-green-600 hover:to-green-700 transition duration-200 text-lg shadow-lg"
                                >
                                    ✓ Confirm All Details
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
