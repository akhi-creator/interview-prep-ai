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
        <div className="min-h-screen bg-[hsl(222,47%,11%)]">
            {/* Sidebar - Fixed on left */}
            <Sidebar />

            {/* Main content wrapper with left margin for sidebar */}
            <div className="lg:ml-72 min-h-screen flex flex-col">
                {/* Header - Sticky at top */}
                <Header title={title} showSearch={showSearch} />

                {/* Main content area with proper padding */}
                <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-x-hidden">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
