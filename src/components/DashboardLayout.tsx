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
            <Sidebar />
            <main className="lg:pl-72">
                <Header title={title} showSearch={showSearch} />
                <div className="p-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
