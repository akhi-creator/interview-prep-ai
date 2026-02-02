'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useStore } from '@/store/useStore';
import {
    TrendingUp,
    TrendingDown,
    Calendar,
    Target,
    Award,
    Clock,
    MessageSquare,
    BarChart3,
    PieChart,
    Flame,
    ChevronDown,
    Download,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

const monthlyData = [
    { month: 'Aug', interviews: 12, score: 65, hours: 8 },
    { month: 'Sep', interviews: 18, score: 70, hours: 12 },
    { month: 'Oct', interviews: 15, score: 72, hours: 10 },
    { month: 'Nov', interviews: 22, score: 75, hours: 15 },
    { month: 'Dec', interviews: 20, score: 78, hours: 14 },
    { month: 'Jan', interviews: 24, score: 82, hours: 18 },
];

const categoryPerformance = [
    { category: 'Behavioral', score: 85, improvement: 12, color: 'from-blue-500 to-cyan-500' },
    { category: 'Technical', score: 78, improvement: 8, color: 'from-purple-500 to-violet-500' },
    { category: 'System Design', score: 72, improvement: 15, color: 'from-orange-500 to-yellow-500' },
    { category: 'Coding', score: 80, improvement: 10, color: 'from-green-500 to-emerald-500' },
    { category: 'Product', score: 68, improvement: -2, color: 'from-pink-500 to-rose-500' },
];

const recentSessions = [
    { id: 1, type: 'AI Mock Interview', category: 'System Design', score: 85, duration: 45, date: '2024-01-28' },
    { id: 2, type: 'Practice Session', category: 'Behavioral', score: 92, duration: 30, date: '2024-01-27' },
    { id: 3, type: 'AI Mock Interview', category: 'Technical', score: 78, duration: 60, date: '2024-01-26' },
    { id: 4, type: 'Peer Practice', category: 'Coding', score: 82, duration: 45, date: '2024-01-25' },
    { id: 5, type: 'Practice Session', category: 'Behavioral', score: 88, duration: 25, date: '2024-01-24' },
];

const skillBreakdown = [
    { skill: 'Communication', level: 85 },
    { skill: 'Problem Solving', level: 82 },
    { skill: 'Technical Knowledge', level: 78 },
    { skill: 'Leadership', level: 75 },
    { skill: 'Confidence', level: 72 },
    { skill: 'Time Management', level: 80 },
];

export default function AnalyticsPage() {
    const { user } = useStore();
    const [timeRange, setTimeRange] = useState('6months');

    const stats = [
        {
            label: 'Total Interviews',
            value: user?.interviewsCompleted || 24,
            change: '+8',
            trend: 'up',
            icon: MessageSquare,
            color: 'text-violet-400 bg-violet-500/20'
        },
        {
            label: 'Average Score',
            value: `${user?.averageScore || 78}%`,
            change: '+5%',
            trend: 'up',
            icon: Target,
            color: 'text-green-400 bg-green-500/20'
        },
        {
            label: 'Practice Hours',
            value: '42h',
            change: '+12h',
            trend: 'up',
            icon: Clock,
            color: 'text-cyan-400 bg-cyan-500/20'
        },
        {
            label: 'Current Streak',
            value: `${user?.streak || 7} days`,
            change: 'Best: 14',
            trend: 'neutral',
            icon: Flame,
            color: 'text-orange-400 bg-orange-500/20'
        }
    ];

    return (
        <DashboardLayout title="Analytics">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Performance Analytics</h1>
                        <p className="text-gray-400">Track your interview preparation progress</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <select
                            value={timeRange}
                            onChange={(e) => setTimeRange(e.target.value)}
                            className="px-4 py-2 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white outline-none"
                        >
                            <option value="7days">Last 7 days</option>
                            <option value="30days">Last 30 days</option>
                            <option value="6months">Last 6 months</option>
                            <option value="1year">Last year</option>
                        </select>
                        <button className="flex items-center gap-2 px-4 py-2 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
                            <Download className="w-4 h-4" />
                            Export
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="flex items-center justify-between mb-3">
                                <div className={`p-2.5 rounded-xl ${stat.color}`}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                                {stat.trend === 'up' && (
                                    <div className="flex items-center gap-1 text-green-400 text-sm">
                                        <ArrowUpRight className="w-4 h-4" />
                                        {stat.change}
                                    </div>
                                )}
                                {stat.trend === 'down' && (
                                    <div className="flex items-center gap-1 text-red-400 text-sm">
                                        <ArrowDownRight className="w-4 h-4" />
                                        {stat.change}
                                    </div>
                                )}
                                {stat.trend === 'neutral' && (
                                    <span className="text-xs text-gray-500">{stat.change}</span>
                                )}
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Progress Chart */}
                    <div className="lg:col-span-2 p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-white">Progress Over Time</h3>
                                <p className="text-sm text-gray-500">Interview performance trend</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-violet-500" />
                                    <span className="text-xs text-gray-400">Score</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-cyan-500" />
                                    <span className="text-xs text-gray-400">Interviews</span>
                                </div>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <div className="h-64 flex items-end justify-between gap-4">
                            {monthlyData.map((data, index) => (
                                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                                    <div className="w-full flex flex-col items-center gap-1">
                                        <span className="text-xs text-violet-400">{data.score}%</span>
                                        <div className="w-full flex gap-1 justify-center">
                                            <div
                                                className="w-5 bg-gradient-to-t from-violet-600 to-violet-400 rounded-t-lg transition-all duration-500"
                                                style={{ height: `${data.score * 2}px` }}
                                            />
                                            <div
                                                className="w-5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-lg transition-all duration-500"
                                                style={{ height: `${data.interviews * 8}px` }}
                                            />
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">{data.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Category Performance */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-6">Category Performance</h3>
                        <div className="space-y-4">
                            {categoryPerformance.map((cat) => (
                                <div key={cat.category}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-gray-300">{cat.category}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-white">{cat.score}%</span>
                                            <span className={`text-xs ${cat.improvement >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                {cat.improvement >= 0 ? '+' : ''}{cat.improvement}%
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-500`}
                                            style={{ width: `${cat.score}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Skills & Recent Sessions */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Skill Breakdown */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-6">Skill Breakdown</h3>
                        <div className="space-y-4">
                            {skillBreakdown.map((skill) => (
                                <div key={skill.skill} className="flex items-center gap-4">
                                    <div className="w-32 text-sm text-gray-400">{skill.skill}</div>
                                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all"
                                            style={{ width: `${skill.level}%` }}
                                        />
                                    </div>
                                    <div className="w-12 text-right text-sm font-medium text-white">{skill.level}%</div>
                                </div>
                            ))}
                        </div>

                        {/* Radar-like Visualization */}
                        <div className="mt-8 flex justify-center">
                            <div className="relative w-48 h-48">
                                {/* Hexagon background */}
                                <svg viewBox="0 0 100 100" className="w-full h-full">
                                    <polygon
                                        points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="1"
                                    />
                                    <polygon
                                        points="50,20 80,35 80,65 50,80 20,65 20,35"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="1"
                                    />
                                    <polygon
                                        points="50,35 65,42.5 65,57.5 50,65 35,57.5 35,42.5"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="1"
                                    />
                                    {/* Data polygon */}
                                    <polygon
                                        points="50,12 85,30 82,68 50,85 18,68 15,30"
                                        fill="rgba(124, 58, 237, 0.2)"
                                        stroke="rgba(124, 58, 237, 0.8)"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Recent Sessions */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-white">Recent Sessions</h3>
                            <button className="text-sm text-violet-400 hover:text-violet-300">View All</button>
                        </div>
                        <div className="space-y-4">
                            {recentSessions.map((session) => (
                                <div
                                    key={session.id}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors cursor-pointer"
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${session.score >= 85 ? 'bg-green-500/20' :
                                            session.score >= 70 ? 'bg-yellow-500/20' : 'bg-red-500/20'
                                        }`}>
                                        <span className={`text-lg font-bold ${session.score >= 85 ? 'text-green-400' :
                                                session.score >= 70 ? 'text-yellow-400' : 'text-red-400'
                                            }`}>
                                            {session.score}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-white truncate">{session.type}</div>
                                        <div className="text-sm text-gray-500">{session.category}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm text-gray-400">{session.duration} min</div>
                                        <div className="text-xs text-gray-600">{session.date}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Insights Card */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                            <Award className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-lg font-semibold text-white mb-2">AI Insights</h4>
                            <p className="text-gray-400 mb-4">
                                Based on your recent performance, here are personalized recommendations:
                            </p>
                            <ul className="space-y-2 text-sm text-gray-300">
                                <li className="flex items-start gap-2">
                                    <span className="text-violet-400">•</span>
                                    <span>Your <strong>System Design</strong> scores improved by 15%! Keep practicing high-level architecture questions.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-violet-400">•</span>
                                    <span>Focus on <strong>Product</strong> questions - this is your lowest scoring category.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-violet-400">•</span>
                                    <span>You&apos;re on track to hit your goal of 30 interviews this month. 6 more to go!</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
