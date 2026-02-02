'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useStore } from '@/store/useStore';
import {
    Bell,
    CheckCircle2,
    Trophy,
    Calendar,
    Users,
    Sparkles,
    MessageSquare,
    Info,
    Trash2,
    Check
} from 'lucide-react';

export default function NotificationsPage() {
    const { notifications, markAsRead, clearNotifications } = useStore();
    const [filter, setFilter] = useState('all');

    const allNotifications = [
        ...notifications,
        {
            id: '3',
            userId: '1',
            type: 'feedback',
            title: 'Interview Feedback Ready',
            message: 'Your AI interview feedback is ready. Check your analytics for detailed insights.',
            read: true,
            createdAt: new Date(Date.now() - 3600000)
        },
        {
            id: '4',
            userId: '1',
            type: 'peer-request',
            title: 'New Peer Practice Request',
            message: 'Sarah Chen wants to schedule a mock interview with you.',
            read: true,
            createdAt: new Date(Date.now() - 86400000)
        },
        {
            id: '5',
            userId: '1',
            type: 'system',
            title: 'New Feature: Resume Review',
            message: 'We\'ve launched AI-powered resume review. Try it now!',
            read: true,
            createdAt: new Date(Date.now() - 172800000)
        }
    ];

    const filteredNotifications = allNotifications.filter(n => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.type === filter;
    });

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'achievement': return Trophy;
            case 'reminder': return Calendar;
            case 'feedback': return MessageSquare;
            case 'peer-request': return Users;
            case 'system': return Info;
            default: return Bell;
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'achievement': return 'bg-yellow-500/20 text-yellow-400';
            case 'reminder': return 'bg-violet-500/20 text-violet-400';
            case 'feedback': return 'bg-green-500/20 text-green-400';
            case 'peer-request': return 'bg-cyan-500/20 text-cyan-400';
            case 'system': return 'bg-blue-500/20 text-blue-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    const formatTime = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    const unreadCount = allNotifications.filter(n => !n.read).length;

    return (
        <DashboardLayout title="Notifications">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Notifications</h1>
                        <p className="text-gray-400">{unreadCount} unread notifications</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-4 py-2 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors text-sm">
                            <Check className="w-4 h-4 inline mr-2" />
                            Mark all read
                        </button>
                        <button
                            onClick={clearNotifications}
                            className="px-4 py-2 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-gray-400 hover:text-red-400 transition-colors text-sm"
                        >
                            <Trash2 className="w-4 h-4 inline mr-2" />
                            Clear all
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    {[
                        { id: 'all', label: 'All' },
                        { id: 'unread', label: 'Unread' },
                        { id: 'achievement', label: 'Achievements' },
                        { id: 'reminder', label: 'Reminders' },
                        { id: 'feedback', label: 'Feedback' },
                        { id: 'peer-request', label: 'Peer Requests' },
                        { id: 'system', label: 'System' }
                    ].map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFilter(f.id)}
                            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all text-sm ${filter === f.id
                                    ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                    : 'bg-[hsl(217,33%,14%)] text-gray-400 border border-white/5 hover:text-white'
                                }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Notifications List */}
                <div className="space-y-3">
                    {filteredNotifications.map((notification) => {
                        const Icon = getNotificationIcon(notification.type);
                        return (
                            <div
                                key={notification.id}
                                onClick={() => markAsRead(notification.id)}
                                className={`p-5 rounded-2xl border cursor-pointer transition-all ${!notification.read
                                        ? 'bg-violet-500/5 border-violet-500/20'
                                        : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h3 className="font-semibold text-white mb-1">
                                                    {notification.title}
                                                    {!notification.read && (
                                                        <span className="ml-2 w-2 h-2 bg-violet-500 rounded-full inline-block" />
                                                    )}
                                                </h3>
                                                <p className="text-gray-400 text-sm">{notification.message}</p>
                                            </div>
                                            <span className="text-xs text-gray-500 whitespace-nowrap">
                                                {formatTime(new Date(notification.createdAt))}
                                            </span>
                                        </div>

                                        {notification.type === 'peer-request' && (
                                            <div className="flex gap-2 mt-3">
                                                <button className="px-3 py-1.5 bg-violet-500/20 text-violet-400 rounded-lg text-sm font-medium hover:bg-violet-500/30 transition-colors">
                                                    Accept
                                                </button>
                                                <button className="px-3 py-1.5 bg-white/5 text-gray-400 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                                                    Decline
                                                </button>
                                            </div>
                                        )}

                                        {notification.type === 'feedback' && (
                                            <button className="mt-3 text-sm text-violet-400 hover:text-violet-300">
                                                View Feedback →
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {filteredNotifications.length === 0 && (
                    <div className="text-center py-16">
                        <Bell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-white mb-2">No notifications</h3>
                        <p className="text-gray-500">You&apos;re all caught up!</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
