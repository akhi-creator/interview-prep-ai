'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface DashboardLayoutProps {
    children: ReactNode;
    title?: string;
    showSearch?: boolean;
}

export function DashboardLayout({ children, title, showSearch = true }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-[hsl(222,47%,11%)] relative">
            {/* Animated Background Gradient */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[150px]" />
                <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
            </div>

            {/* Sidebar - Fixed on left */}
            <Sidebar />

            {/* Main content wrapper with left margin for sidebar */}
            <div className="lg:ml-72 min-h-screen flex flex-col relative z-10">
                {/* Header - Sticky at top */}
                <Header title={title} showSearch={showSearch} />

                {/* Main content area with proper padding */}
                <main className="flex-1 p-4 sm:p-5 md:p-6 lg:p-8 overflow-x-hidden pb-8">
                    <div className="max-w-7xl mx-auto w-full animate-fade-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
