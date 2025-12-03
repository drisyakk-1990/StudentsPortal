import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/api/login', {
                email,
                password,
                role
            });

            const user = response.data.user;
            localStorage.setItem('user', JSON.stringify(user));

            if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/student');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center font-sans relative"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')"
            }}
        >
            {/* Dark overlay for background */}
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative z-10 w-[400px]">
                {/* Login Card */}
                <div className="bg-slate-900/95 rounded-lg shadow-2xl overflow-hidden border border-slate-700 backdrop-blur-sm">
                    {/* Header with Glossy effect */}
                    <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 p-6 text-center border-b border-slate-700 shadow-lg">
                        <div className="absolute inset-0 bg-white/5"></div> {/* Gloss shine */}
                        <h2 className="relative text-2xl font-bold text-white flex justify-center items-center gap-2">
                            <span className="bg-blue-500 px-3 py-1 rounded shadow-lg shadow-blue-500/50">Employer</span>
                            <span className="text-white drop-shadow-md">Login</span>
                        </h2>
                    </div>

                    <div className="p-8 pt-6">
                        {error && (
                            <div className="bg-red-500/20 border border-red-500 text-red-100 px-3 py-2 rounded mb-4 text-sm text-center shadow-inner">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin}>
                            {/* Role Selection */}
                            <div className="mb-4">
                                <label className="block text-blue-300 text-sm font-semibold mb-1">Role</label>
                                <select
                                    className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                >
                                    <option value="student">Student</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="block text-blue-300 text-sm font-semibold mb-1">User Name</label>
                                <input
                                    type="email"
                                    className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-blue-300 text-sm font-semibold mb-1">Password</label>
                                <input
                                    type="password"
                                    className="w-full bg-slate-50 border border-slate-300 rounded px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <label className="flex items-center text-blue-300 text-sm cursor-pointer hover:text-blue-200 transition-colors">
                                    <input
                                        type="checkbox"
                                        className="mr-2 rounded text-blue-500 focus:ring-blue-500 bg-slate-700 border-slate-600"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    Remember Me
                                </label>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="bg-gradient-to-b from-lime-500 to-lime-600 text-white font-bold py-2 px-8 rounded shadow-lg hover:from-lime-400 hover:to-lime-500 transition duration-200 transform hover:scale-105 active:scale-95 border-t border-lime-400"
                                >
                                    Login
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Footer Text */}
                <div className="text-center mt-8 text-slate-300 text-sm drop-shadow-md">
                    Powered by <span className="font-bold text-white">Alan's Academy Solutions</span>.
                </div>
            </div>
        </div>
    );
};

export default Login;
