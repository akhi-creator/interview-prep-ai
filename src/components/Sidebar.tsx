'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    MessageSquare,
    BookOpen,
    BarChart3,
    Building2,
    Users,
    Calendar,
    Settings,
    HelpCircle,
    FileText,
    Sparkles,
    LogOut,
    ChevronLeft,
    Bell,
    X
} from 'lucide-react';
import { useStore } from '@/store/useStore';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Interview', href: '/interview', icon: MessageSquare },
    { name: 'Question Bank', href: '/questions', icon: BookOpen },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Companies', href: '/companies', icon: Building2 },
    { name: 'Peer Practice', href: '/peer-practice', icon: Users },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
    { name: 'Resume Review', href: '/resume', icon: FileText },
    { name: 'Learning Path', href: '/learning', icon: Sparkles },
];

const secondaryNav = [
    { name: 'Settings', href: '/settings', icon: Settings },
    { name: 'Help & Support', href: '/help', icon: HelpCircle },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user, sidebarOpen, setSidebarOpen, notifications } = useStore();

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <>
            {/* Mobile overlay */}
            <div
                className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-50 h-screen transition-all duration-300 ease-out
                    ${sidebarOpen ? 'translate-x-0 shadow-2xl shadow-black/50' : '-translate-x-full lg:translate-x-0 lg:shadow-none'}
                    w-72 bg-[hsl(217,33%,14%)] border-r border-[hsl(217,33%,25%)]/50 overflow-hidden`}
            >
                <div className="flex flex-col h-full">
                    {/* Logo Header */}
                    <div className="flex items-center justify-between p-5 border-b border-[hsl(217,33%,25%)] flex-shrink-0">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <div className="min-w-0">
                                <span className="text-lg font-bold text-white block">InterviewAI</span>
                                <span className="text-xs text-gray-400 block">Ace Your Interview</span>
                            </div>
                        </Link>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* User Profile Card */}
                    {user && (
                        <div className="p-3 mx-3 mt-4 rounded-xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20 flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                                    <p className="text-xs text-gray-400 truncate">{user.targetRole}</p>
                                </div>
                                <Link href="/notifications" className="relative p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0">
                                    <Bell className="w-4 h-4 text-gray-400" />
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-medium">
                                            {unreadCount}
                                        </span>
                                    )}
                                </Link>
                            </div>
                            <div className="mt-3 flex items-center gap-2">
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-400">Today&apos;s Progress</span>
                                        <span className="text-violet-400">75%</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full w-3/4 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-medium flex-shrink-0">
                                    🔥 {user.streak}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Main Navigation - Scrollable */}
                    <nav className="flex-1 px-3 py-4 overflow-y-auto min-h-0">
                        <div className="space-y-1">
                            {navigation.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                                            ${isActive
                                                ? 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-white border border-violet-500/30'
                                                : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                                            }`}
                                    >
                                        <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-violet-400' : ''}`} />
                                        <span className="font-medium truncate">{item.name}</span>
                                        {item.name === 'AI Interview' && (
                                            <span className="ml-auto px-2 py-0.5 text-[10px] bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-full flex-shrink-0">
                                                NEW
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="mt-6 pt-4 border-t border-[hsl(217,33%,25%)]">
                            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                Settings
                            </p>
                            <div className="space-y-1">
                                {secondaryNav.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
                                                ${isActive
                                                    ? 'bg-white/10 text-white'
                                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                                }`}
                                        >
                                            <item.icon className="w-5 h-5 flex-shrink-0" />
                                            <span className="font-medium truncate">{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </nav>

                    {/* Upgrade Card - Fixed at bottom */}
                    <div className="p-3 mx-3 mb-3 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 relative overflow-hidden flex-shrink-0">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-2xl" />
                        <h4 className="text-white font-semibold mb-1 text-sm relative z-10">Upgrade to Pro</h4>
                        <p className="text-violet-200 text-xs mb-2 relative z-10">Unlock unlimited AI interviews</p>
                        <button className="w-full py-1.5 bg-white text-violet-600 rounded-lg font-semibold text-xs hover:bg-gray-100 transition-colors relative z-10">
                            Upgrade Now
                        </button>
                    </div>

                    {/* Logout Button */}
                    <div className="p-3 border-t border-[hsl(217,33%,25%)] flex-shrink-0">
                        <button className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
                            <LogOut className="w-5 h-5 flex-shrink-0" />
                            <span className="font-medium">Log Out</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
