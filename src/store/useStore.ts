import { create } from 'zustand';
import { User, Interview, Question, Notification } from '@/types';

interface AppState {
    // User
    user: User | null;
    setUser: (user: User | null) => void;

    // Current Interview
    currentInterview: Interview | null;
    setCurrentInterview: (interview: Interview | null) => void;

    // Questions
    selectedCategory: string | null;
    setSelectedCategory: (category: string | null) => void;

    // UI State
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;

    // Notifications
    notifications: Notification[];
    addNotification: (notification: Notification) => void;
    markAsRead: (id: string) => void;
    clearNotifications: () => void;

    // Recording State
    isRecording: boolean;
    setIsRecording: (recording: boolean) => void;

    // Theme
    theme: 'dark' | 'light';
    toggleTheme: () => void;
}

export const useStore = create<AppState>((set) => ({
    // User
    user: {
        id: '1',
        name: 'Alex Johnson',
        email: 'alex@example.com',
        targetRole: 'Senior Software Engineer',
        experienceLevel: 'mid',
        targetCompanies: ['Google', 'Meta', 'Amazon'],
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'System Design'],
        interviewsCompleted: 24,
        averageScore: 78,
        streak: 7,
        joinedAt: new Date('2024-01-15')
    },
    setUser: (user) => set({ user }),

    // Current Interview
    currentInterview: null,
    setCurrentInterview: (interview) => set({ currentInterview: interview }),

    // Questions
    selectedCategory: null,
    setSelectedCategory: (category) => set({ selectedCategory: category }),

    // UI State
    sidebarOpen: true,
    setSidebarOpen: (open) => set({ sidebarOpen: open }),

    // Notifications
    notifications: [
        {
            id: '1',
            userId: '1',
            type: 'achievement',
            title: '🎉 7 Day Streak!',
            message: 'You\'ve practiced for 7 days in a row. Keep it up!',
            read: false,
            createdAt: new Date()
        },
        {
            id: '2',
            userId: '1',
            type: 'reminder',
            title: 'Interview Reminder',
            message: 'Your mock interview with AI is scheduled for tomorrow at 3 PM.',
            read: false,
            createdAt: new Date()
        }
    ],
    addNotification: (notification) =>
        set((state) => ({ notifications: [notification, ...state.notifications] })),
    markAsRead: (id) =>
        set((state) => ({
            notifications: state.notifications.map((n) =>
                n.id === id ? { ...n, read: true } : n
            )
        })),
    clearNotifications: () => set({ notifications: [] }),

    // Recording State
    isRecording: false,
    setIsRecording: (recording) => set({ isRecording: recording }),

    // Theme
    theme: 'dark',
    toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' }))
}));
