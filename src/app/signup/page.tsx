'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowRight, Chrome, Check } from 'lucide-react';

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [targetRole, setTargetRole] = useState('');

    const roles = [
        { id: 'swe', name: 'Software Engineer', icon: '💻' },
        { id: 'fe', name: 'Frontend Engineer', icon: '🎨' },
        { id: 'be', name: 'Backend Engineer', icon: '⚙️' },
        { id: 'fs', name: 'Full Stack Engineer', icon: '🔧' },
        { id: 'ml', name: 'ML Engineer', icon: '🤖' },
        { id: 'data', name: 'Data Scientist', icon: '📊' },
        { id: 'pm', name: 'Product Manager', icon: '📋' },
        { id: 'em', name: 'Engineering Manager', icon: '👥' },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            window.location.href = '/dashboard';
        }, 1000);
    };

    const passwordStrength = () => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    return (
        <div className="min-h-screen bg-[hsl(222,47%,11%)] flex">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-violet-600 to-purple-800 p-12 flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white">InterviewAI</span>
                    </Link>
                </div>

                <div className="relative z-10">
                    <h1 className="text-4xl font-bold text-white mb-4">
                        Start Your Journey 🚀
                    </h1>
                    <p className="text-lg text-violet-200 mb-8">
                        Join thousands of successful candidates who landed their dream jobs using our AI-powered interview preparation.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-white/80">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">✓</div>
                            <span>Unlimited AI mock interviews</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/80">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">✓</div>
                            <span>Personalized feedback & analytics</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/80">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">✓</div>
                            <span>Company-specific preparation</span>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 text-sm text-violet-200">
                    © 2024 InterviewAI. All rights reserved.
                </div>
            </div>

            {/* Right Panel - Signup Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    <div className="lg:hidden mb-8">
                        <Link href="/" className="flex items-center gap-3 justify-center">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">InterviewAI</span>
                        </Link>
                    </div>

                    {/* Progress Steps */}
                    <div className="flex items-center justify-center gap-8 mb-8">
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= 1 ? 'bg-violet-500 text-white' : 'bg-gray-700 text-gray-400'
                                }`}>
                                {step > 1 ? <Check className="w-4 h-4" /> : '1'}
                            </div>
                            <span className={`text-sm ${step >= 1 ? 'text-white' : 'text-gray-500'}`}>Account</span>
                        </div>
                        <div className="w-12 h-0.5 bg-gray-700">
                            <div className={`h-full bg-violet-500 transition-all ${step > 1 ? 'w-full' : 'w-0'}`} />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= 2 ? 'bg-violet-500 text-white' : 'bg-gray-700 text-gray-400'
                                }`}>
                                2
                            </div>
                            <span className={`text-sm ${step >= 2 ? 'text-white' : 'text-gray-500'}`}>Goals</span>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">
                            {step === 1 ? 'Create Account' : 'Choose Your Path'}
                        </h2>
                        <p className="text-gray-400">
                            {step === 1 ? (
                                <>
                                    Already have an account?{' '}
                                    <Link href="/login" className="text-violet-400 hover:text-violet-300">
                                        Sign in
                                    </Link>
                                </>
                            ) : (
                                'What role are you preparing for?'
                            )}
                        </p>
                    </div>

                    {step === 1 ? (
                        <>
                            {/* Social Signup */}
                            <div className="space-y-3 mb-8">
                                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white font-medium hover:bg-[hsl(217,33%,17%)] transition-colors">
                                    <Chrome className="w-5 h-5" />
                                    Continue with Google
                                </button>
                            </div>

                            <div className="relative mb-8">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/10" />
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-[hsl(222,47%,11%)] text-gray-500">or continue with email</span>
                                </div>
                            </div>

                            {/* Email Signup Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your name"
                                            className="w-full pl-12 pr-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            className="w-full pl-12 pr-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Create a password"
                                            className="w-full pl-12 pr-12 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    {/* Password Strength */}
                                    {password && (
                                        <div className="mt-2">
                                            <div className="flex gap-1 mb-1">
                                                {[1, 2, 3, 4].map((level) => (
                                                    <div
                                                        key={level}
                                                        className={`h-1 flex-1 rounded-full transition-colors ${passwordStrength() >= level
                                                                ? level <= 1 ? 'bg-red-500' : level <= 2 ? 'bg-yellow-500' : 'bg-green-500'
                                                                : 'bg-gray-700'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                            <p className="text-xs text-gray-500">
                                                {passwordStrength() <= 1 ? 'Weak' : passwordStrength() <= 2 ? 'Fair' : passwordStrength() <= 3 ? 'Good' : 'Strong'}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                                >
                                    Continue
                                    <ArrowRight className="w-5 h-5" />
                                </button>

                                <p className="text-xs text-center text-gray-500">
                                    By signing up, you agree to our{' '}
                                    <Link href="/terms" className="text-violet-400 hover:underline">Terms</Link>
                                    {' '}and{' '}
                                    <Link href="/privacy" className="text-violet-400 hover:underline">Privacy Policy</Link>
                                </p>
                            </form>
                        </>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-3">
                                {roles.map((role) => (
                                    <button
                                        key={role.id}
                                        type="button"
                                        onClick={() => setTargetRole(role.id)}
                                        className={`p-4 rounded-xl border text-left transition-all ${targetRole === role.id
                                                ? 'bg-violet-500/10 border-violet-500/50 ring-2 ring-violet-500/20'
                                                : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/20'
                                            }`}
                                    >
                                        <div className="text-2xl mb-2">{role.icon}</div>
                                        <div className="text-sm font-medium text-white">{role.name}</div>
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex-1 py-3 bg-[hsl(217,33%,14%)] border border-white/10 text-white font-semibold rounded-xl hover:bg-[hsl(217,33%,17%)] transition-colors"
                                >
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    disabled={!targetRole || isLoading}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            Get Started
                                            <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
