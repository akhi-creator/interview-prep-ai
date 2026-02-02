'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import {
    Calendar,
    Clock,
    Plus,
    ChevronLeft,
    ChevronRight,
    Video,
    Users,
    Sparkles,
    MoreHorizontal,
    Bell,
    X
} from 'lucide-react';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

interface ScheduledEvent {
    id: number;
    title: string;
    type: 'ai' | 'peer' | 'real';
    date: Date;
    time: string;
    duration: number;
    category: string;
}

const sampleEvents: ScheduledEvent[] = [
    { id: 1, title: 'AI Mock Interview', type: 'ai', date: new Date(2026, 1, 3), time: '10:00', duration: 45, category: 'System Design' },
    { id: 2, title: 'Peer Practice Session', type: 'peer', date: new Date(2026, 1, 3), time: '14:00', duration: 60, category: 'Behavioral' },
    { id: 3, title: 'Google Interview', type: 'real', date: new Date(2026, 1, 5), time: '11:00', duration: 90, category: 'Full Loop' },
    { id: 4, title: 'AI Mock Interview', type: 'ai', date: new Date(2026, 1, 7), time: '09:00', duration: 30, category: 'Coding' },
    { id: 5, title: 'Peer Practice Session', type: 'peer', date: new Date(2026, 1, 10), time: '16:00', duration: 45, category: 'Technical' },
];

export default function SchedulePage() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)); // February 2026
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2026, 1, 3));
    const [showNewEventModal, setShowNewEventModal] = useState(false);

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startingDayIndex = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const getEventsForDate = (date: Date) => {
        return sampleEvents.filter(event =>
            event.date.getDate() === date.getDate() &&
            event.date.getMonth() === date.getMonth() &&
            event.date.getFullYear() === date.getFullYear()
        );
    };

    const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

    const getEventTypeColor = (type: string) => {
        switch (type) {
            case 'ai': return 'bg-violet-500';
            case 'peer': return 'bg-cyan-500';
            case 'real': return 'bg-green-500';
            default: return 'bg-gray-500';
        }
    };

    const getEventTypeIcon = (type: string) => {
        switch (type) {
            case 'ai': return Sparkles;
            case 'peer': return Users;
            case 'real': return Video;
            default: return Calendar;
        }
    };

    return (
        <DashboardLayout title="Schedule">
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                    {/* Calendar Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white">
                            {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                        </h2>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={prevMonth}
                                className="p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setCurrentDate(new Date())}
                                className="px-3 py-1.5 text-sm bg-violet-500/20 text-violet-400 rounded-lg hover:bg-violet-500/30 transition-colors"
                            >
                                Today
                            </button>
                            <button
                                onClick={nextMonth}
                                className="p-2 rounded-lg hover:bg-white/5 text-gray-400 transition-colors"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Days of Week */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {daysOfWeek.map((day) => (
                            <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1">
                        {/* Empty cells for days before month starts */}
                        {Array.from({ length: startingDayIndex }).map((_, index) => (
                            <div key={`empty-${index}`} className="h-24 p-2 rounded-lg bg-[hsl(217,33%,12%)]" />
                        ))}

                        {/* Days of month */}
                        {Array.from({ length: daysInMonth }).map((_, index) => {
                            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), index + 1);
                            const events = getEventsForDate(date);
                            const isSelected = selectedDate?.toDateString() === date.toDateString();
                            const isToday = date.toDateString() === new Date().toDateString();

                            return (
                                <button
                                    key={index}
                                    onClick={() => setSelectedDate(date)}
                                    className={`h-24 p-2 rounded-lg text-left transition-all hover:bg-[hsl(217,33%,20%)] ${isSelected
                                            ? 'bg-violet-500/20 border border-violet-500/50'
                                            : 'bg-[hsl(217,33%,17%)] border border-transparent'
                                        }`}
                                >
                                    <div className={`text-sm font-medium mb-1 ${isToday ? 'text-violet-400' : isSelected ? 'text-white' : 'text-gray-400'
                                        }`}>
                                        {index + 1}
                                    </div>
                                    <div className="space-y-1">
                                        {events.slice(0, 2).map((event) => (
                                            <div
                                                key={event.id}
                                                className={`text-xs px-1.5 py-0.5 rounded truncate ${getEventTypeColor(event.type)} bg-opacity-20 text-white`}
                                            >
                                                {event.time} {event.title}
                                            </div>
                                        ))}
                                        {events.length > 2 && (
                                            <div className="text-xs text-gray-500">+{events.length - 2} more</div>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                        <h3 className="text-lg font-semibold text-white mb-4">Quick Schedule</h3>
                        <div className="space-y-3">
                            <button
                                onClick={() => setShowNewEventModal(true)}
                                className="w-full flex items-center gap-3 p-3 rounded-xl bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 transition-colors"
                            >
                                <Sparkles className="w-5 h-5" />
                                <span className="font-medium">AI Mock Interview</span>
                            </button>
                            <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-[hsl(217,33%,17%)] text-gray-300 hover:bg-[hsl(217,33%,20%)] transition-colors">
                                <Users className="w-5 h-5" />
                                <span className="font-medium">Find Peer Partner</span>
                            </button>
                            <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-[hsl(217,33%,17%)] text-gray-300 hover:bg-[hsl(217,33%,20%)] transition-colors">
                                <Calendar className="w-5 h-5" />
                                <span className="font-medium">Add Real Interview</span>
                            </button>
                        </div>
                    </div>

                    {/* Selected Date Events */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-white">
                                {selectedDate?.toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    month: 'short',
                                    day: 'numeric'
                                })}
                            </h3>
                            <button className="p-2 rounded-lg hover:bg-white/5 text-gray-400">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        {selectedDateEvents.length === 0 ? (
                            <div className="text-center py-8">
                                <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                <p className="text-gray-500">No events scheduled</p>
                                <button className="mt-4 text-sm text-violet-400 hover:text-violet-300">
                                    + Add an event
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {selectedDateEvents.map((event) => {
                                    const Icon = getEventTypeIcon(event.type);
                                    return (
                                        <div
                                            key={event.id}
                                            className="p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors cursor-pointer"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-8 h-8 rounded-lg ${getEventTypeColor(event.type)} bg-opacity-20 flex items-center justify-center`}>
                                                        <Icon className="w-4 h-4 text-white" />
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-white">{event.title}</div>
                                                        <div className="text-xs text-gray-500">{event.category}</div>
                                                    </div>
                                                </div>
                                                <button className="p-1 hover:bg-white/5 rounded">
                                                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {event.time}
                                                </div>
                                                <div>{event.duration} min</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Upcoming Reminders */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Bell className="w-5 h-5 text-yellow-400" />
                            Reminders
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                                <span className="text-gray-300">Google interview in 2 days</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-2 h-2 bg-violet-400 rounded-full" />
                                <span className="text-gray-300">Complete system design prep</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* New Event Modal */}
            {showNewEventModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-[hsl(217,33%,14%)] rounded-2xl p-6 w-full max-w-md border border-white/10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Schedule Interview</h3>
                            <button
                                onClick={() => setShowNewEventModal(false)}
                                className="p-2 hover:bg-white/5 rounded-lg"
                            >
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Type</label>
                                <select className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none">
                                    <option>AI Mock Interview</option>
                                    <option>Peer Practice</option>
                                    <option>Real Interview</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                                <select className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none">
                                    <option>Behavioral</option>
                                    <option>Technical</option>
                                    <option>System Design</option>
                                    <option>Coding</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Time</label>
                                    <input
                                        type="time"
                                        className="w-full px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => setShowNewEventModal(false)}
                                    className="flex-1 py-3 bg-[hsl(217,33%,17%)] text-white font-semibold rounded-xl hover:bg-[hsl(217,33%,20%)] transition-colors"
                                >
                                    Cancel
                                </button>
                                <button className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                                    Schedule
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
