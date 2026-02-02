'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useStore } from '@/store/useStore';
import {
    User,
    Mail,
    Lock,
    Bell,
    Globe,
    Moon,
    Sun,
    Shield,
    CreditCard,
    LogOut,
    ChevronRight,
    Camera,
    Save
} from 'lucide-react';

export default function SettingsPage() {
    const { user, theme, toggleTheme } = useStore();
    const [activeTab, setActiveTab] = useState('profile');
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [targetRole, setTargetRole] = useState(user?.targetRole || '');
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        reminders: true,
        marketing: false
    });

    const tabs = [
        { id: 'profile', name: 'Profile', icon: User },
        { id: 'notifications', name: 'Notifications', icon: Bell },
        { id: 'appearance', name: 'Appearance', icon: Moon },
        { id: 'privacy', name: 'Privacy & Security', icon: Shield },
        { id: 'billing', name: 'Billing', icon: CreditCard },
    ];

    return (
        <DashboardLayout title="Settings">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Tabs */}
                    <div className="md:w-64 flex-shrink-0">
                        <div className="p-2 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id
                                            ? 'bg-violet-500/20 text-white'
                                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.name}
                                </button>
                            ))}

                            <hr className="my-2 border-white/5" />

                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
                                <LogOut className="w-5 h-5" />
                                Log Out
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        {activeTab === 'profile' && (
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h2 className="text-xl font-bold text-white mb-6">Profile Settings</h2>

                                {/* Avatar */}
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                                            {user?.name?.charAt(0) || 'A'}
                                        </div>
                                        <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-white hover:bg-violet-600 transition-colors">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">{user?.name}</h3>
                                        <p className="text-sm text-gray-500">{user?.email}</p>
                                        <p className="text-sm text-violet-400">Pro Member</p>
                                    </div>
                                </div>

                                {/* Form */}
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none focus:border-violet-500/50 transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none focus:border-violet-500/50 transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Target Role</label>
                                        <select
                                            value={targetRole}
                                            onChange={(e) => setTargetRole(e.target.value)}
                                            className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none focus:border-violet-500/50 transition-colors"
                                        >
                                            <option>Software Engineer</option>
                                            <option>Senior Software Engineer</option>
                                            <option>Staff Engineer</option>
                                            <option>Engineering Manager</option>
                                            <option>Product Manager</option>
                                            <option>Data Scientist</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Experience Level</label>
                                        <select
                                            className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none focus:border-violet-500/50 transition-colors"
                                        >
                                            <option>Junior (0-2 years)</option>
                                            <option>Mid-Level (2-5 years)</option>
                                            <option>Senior (5-8 years)</option>
                                            <option>Staff/Principal (8+ years)</option>
                                        </select>
                                    </div>

                                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h2 className="text-xl font-bold text-white mb-6">Notification Preferences</h2>

                                <div className="space-y-4">
                                    {[
                                        { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                                        { key: 'push', label: 'Push Notifications', desc: 'Receive notifications in browser' },
                                        { key: 'reminders', label: 'Interview Reminders', desc: 'Get reminded before scheduled interviews' },
                                        { key: 'marketing', label: 'Marketing Emails', desc: 'Receive tips and promotional content' }
                                    ].map((item) => (
                                        <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                            <div>
                                                <div className="font-medium text-white">{item.label}</div>
                                                <div className="text-sm text-gray-500">{item.desc}</div>
                                            </div>
                                            <button
                                                onClick={() => setNotifications({
                                                    ...notifications,
                                                    [item.key]: !notifications[item.key as keyof typeof notifications]
                                                })}
                                                className={`w-12 h-6 rounded-full transition-colors ${notifications[item.key as keyof typeof notifications]
                                                        ? 'bg-violet-500'
                                                        : 'bg-gray-600'
                                                    }`}
                                            >
                                                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifications[item.key as keyof typeof notifications]
                                                        ? 'translate-x-6'
                                                        : 'translate-x-0.5'
                                                    }`} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'appearance' && (
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h2 className="text-xl font-bold text-white mb-6">Appearance</h2>

                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                {theme === 'dark' ? (
                                                    <Moon className="w-5 h-5 text-violet-400" />
                                                ) : (
                                                    <Sun className="w-5 h-5 text-yellow-400" />
                                                )}
                                                <div>
                                                    <div className="font-medium text-white">Theme</div>
                                                    <div className="text-sm text-gray-500">Choose light or dark mode</div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => theme === 'light' && toggleTheme()}
                                                    className={`px-4 py-2 rounded-lg text-sm ${theme === 'dark'
                                                            ? 'bg-violet-500/20 text-white'
                                                            : 'bg-white/5 text-gray-400'
                                                        }`}
                                                >
                                                    Dark
                                                </button>
                                                <button
                                                    onClick={() => theme === 'dark' && toggleTheme()}
                                                    className={`px-4 py-2 rounded-lg text-sm ${theme === 'light'
                                                            ? 'bg-violet-500/20 text-white'
                                                            : 'bg-white/5 text-gray-400'
                                                        }`}
                                                >
                                                    Light
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Globe className="w-5 h-5 text-cyan-400" />
                                                <div>
                                                    <div className="font-medium text-white">Language</div>
                                                    <div className="text-sm text-gray-500">Select your preferred language</div>
                                                </div>
                                            </div>
                                            <select className="px-4 py-2 bg-[hsl(217,33%,20%)] border border-white/10 rounded-lg text-white text-sm outline-none">
                                                <option>English</option>
                                                <option>Spanish</option>
                                                <option>French</option>
                                                <option>German</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'privacy' && (
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h2 className="text-xl font-bold text-white mb-6">Privacy & Security</h2>

                                <div className="space-y-4">
                                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Lock className="w-5 h-5 text-gray-400" />
                                            <div className="text-left">
                                                <div className="font-medium text-white">Change Password</div>
                                                <div className="text-sm text-gray-500">Update your password</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-500" />
                                    </button>

                                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Shield className="w-5 h-5 text-gray-400" />
                                            <div className="text-left">
                                                <div className="font-medium text-white">Two-Factor Authentication</div>
                                                <div className="text-sm text-gray-500">Add extra security to your account</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-500" />
                                    </button>

                                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <User className="w-5 h-5 text-gray-400" />
                                            <div className="text-left">
                                                <div className="font-medium text-white">Download My Data</div>
                                                <div className="text-sm text-gray-500">Get a copy of your data</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-500" />
                                    </button>

                                    <div className="pt-4 border-t border-white/5">
                                        <button className="text-red-400 hover:text-red-300 text-sm">
                                            Delete Account
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'billing' && (
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h2 className="text-xl font-bold text-white mb-6">Billing & Subscription</h2>

                                {/* Current Plan */}
                                <div className="p-5 rounded-xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20 mb-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <div>
                                            <span className="px-3 py-1 text-xs bg-violet-500 text-white rounded-full">Current Plan</span>
                                        </div>
                                        <span className="text-2xl font-bold text-white">$29<span className="text-sm text-gray-400">/mo</span></span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">Pro Plan</h3>
                                    <p className="text-sm text-gray-400 mb-4">Unlimited interviews • All features • Priority support</p>
                                    <div className="flex items-center gap-3">
                                        <button className="px-4 py-2 bg-violet-500/20 text-violet-400 rounded-lg text-sm font-medium hover:bg-violet-500/30 transition-colors">
                                            Manage Subscription
                                        </button>
                                        <button className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                                            View Invoices
                                        </button>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-6 rounded bg-gradient-to-r from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold">
                                                VISA
                                            </div>
                                            <div>
                                                <div className="font-medium text-white">•••• •••• •••• 4242</div>
                                                <div className="text-sm text-gray-500">Expires 12/25</div>
                                            </div>
                                        </div>
                                        <button className="text-sm text-violet-400 hover:text-violet-300">
                                            Update
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
