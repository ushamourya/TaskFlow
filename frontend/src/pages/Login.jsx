
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            navigate('/dashboard');

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#080D19] text-white flex">

            {/* LEFT BRANDING SECTION */}

            <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#0D1525] flex-col justify-between p-12 border-r border-slate-800">

                <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />

                <Link to="/" className="relative flex items-center gap-3 w-fit">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg">
                        ◈
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">TaskFlow</h1>
                        <p className="text-[10px] text-slate-500 tracking-[3px]">
                            PROJECT MANAGEMENT
                        </p>
                    </div>
                </Link>

                <div className="relative max-w-lg">

                    <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-full text-xs text-purple-300 mb-7">
                        ✦ WELCOME BACK TO TASKFLOW
                    </div>

                    <h2 className="text-5xl xl:text-6xl font-bold leading-tight">
                        Your Work.
                        <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                            Your Progress.
                        </span>
                        Your Success.
                    </h2>

                    <p className="text-slate-400 leading-8 mt-7 text-lg">
                        Everything you need to organize projects,
                        manage tasks and achieve your goals is waiting
                        for you in one workspace.
                    </p>

                    <div className="mt-12 bg-[#111c30] border border-slate-700 rounded-3xl p-6 shadow-2xl">

                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="text-xs text-slate-500">
                                    WORKSPACE OVERVIEW
                                </p>
                                <h3 className="font-bold text-lg mt-1">
                                    Stay on Track
                                </h3>
                            </div>
                            <span className="text-3xl">📊</span>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-[#080D19] rounded-xl p-4">
                                <p className="text-xs text-slate-500">Projects</p>
                                <p className="text-2xl font-bold mt-2">📁</p>
                            </div>

                            <div className="bg-[#080D19] rounded-xl p-4">
                                <p className="text-xs text-slate-500">Tasks</p>
                                <p className="text-2xl font-bold mt-2 text-blue-400">✓</p>
                            </div>

                            <div className="bg-[#080D19] rounded-xl p-4">
                                <p className="text-xs text-slate-500">Progress</p>
                                <p className="text-2xl font-bold mt-2 text-purple-400">↗</p>
                            </div>
                        </div>

                        <div className="mt-5 h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                            Organize. Track. Achieve.
                        </p>

                    </div>
                </div>

                <p className="relative text-xs text-slate-600">
                    © 2026 TaskFlow. All rights reserved.
                </p>

            </div>


            {/* RIGHT LOGIN SECTION */}

            <div className="flex-1 flex items-center justify-center px-5 py-12 md:px-10 relative">

                <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="relative w-full max-w-md">

                    {/* MOBILE LOGO */}

                    <Link to="/" className="lg:hidden flex items-center justify-center gap-3 mb-12">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-2xl">
                            ◈
                        </div>
                        <span className="text-2xl font-bold">TaskFlow</span>
                    </Link>

                    <Link
                        to="/"
                        className="text-sm text-slate-500 hover:text-purple-400 transition"
                    >
                        ← Back to Home
                    </Link>

                    <div className="mt-9 mb-9">
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-3xl mb-6">
                            👋
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold">
                            Welcome Back!
                        </h2>

                        <p className="text-slate-400 mt-3">
                            Sign in to continue to your TaskFlow workspace.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* EMAIL */}

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                    ✉
                                </span>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className="w-full bg-[#111c30] border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition"
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                    🔒
                                </span>

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full bg-[#111c30] border border-slate-700 rounded-xl py-4 pl-12 pr-16 text-white placeholder:text-slate-600 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-purple-400 hover:text-purple-300"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {/* ERROR MESSAGE */}

                        {message && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-sm">
                                {message}
                            </div>
                        )}

                        {/* SUBMIT */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? 'Signing In...' : 'Sign In to TaskFlow →'}
                        </button>

                    </form>

                    <div className="relative my-8">
                        <div className="border-t border-slate-800" />
                        <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-[#080D19] px-4 text-xs text-slate-600">
                            YOUR WORKSPACE AWAITS
                        </span>
                    </div>

                    <p className="text-center text-sm text-slate-400">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-purple-400 font-semibold hover:text-purple-300 transition"
                        >
                            Create Account
                        </Link>
                    </p>

                    <p className="text-center text-xs text-slate-600 mt-10">
                        Secure access to your TaskFlow workspace
                    </p>

                </div>
            </div>

        </div>
    );
}

export default Login;
