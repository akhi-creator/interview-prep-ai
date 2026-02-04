'use client';

import { Menu, Search, Bell, Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';
import Link from 'next/link';

interface HeaderProps {
    title?: string;
    showSearch?: boolean;
}

export function Header({ title, showSearch = true }: HeaderProps) {
    const { setSidebarOpen, notifications } = useStore();
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="sticky top-0 z-30 bg-[hsl(222,47%,11%)]/90 backdrop-blur-2xl border-b border-white/5 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between h-16 px-4 md:px-6">
                {/* Left side */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    {/* Mobile menu button */}
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                        <Menu className="w-5 h-5 text-gray-400" />
                    </button>

                    {/* Page title */}
                    {title && (
                        <h1 className="text-lg md:text-xl font-bold text-white truncate">{title}</h1>
                    )}
                </div>

                {/* Center - Search (hidden on mobile) */}
                {showSearch && (
                    <div className="hidden md:flex items-center flex-1 justify-center px-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-[hsl(217,33%,17%)] border border-[hsl(217,33%,25%)] rounded-xl w-full max-w-md">
                            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Search questions, companies..."
                                className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 w-full"
                            />
                            <kbd className="hidden lg:inline-flex px-2 py-0.5 text-xs text-gray-400 bg-[hsl(217,33%,25%)] rounded flex-shrink-0">
                                ⌘K
                            </kbd>
                        </div>
                    </div>
                )}

                {/* Right side */}
                <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
                    {/* Start Interview button (hidden on small screens) */}
                    <Link
                        href="/interview"
                        className="hidden sm:flex items-center gap-2 px-3 md:px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden md:inline">Start Interview</span>
                    </Link>

                    {/* Notifications */}
                    <Link
                        href="/notifications"
                        className="relative p-2 rounded-xl hover:bg-white/5 transition-colors"
                    >
                        <Bell className="w-5 h-5 text-gray-400" />
                        {unreadCount > 0 && (
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                        )}
                    </Link>

                    {/* User avatar */}
                    <Link href="/settings" className="flex-shrink-0">
                        <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-semibold cursor-pointer text-sm">
                            A
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
}
