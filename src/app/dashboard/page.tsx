'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { useStore } from '@/store/useStore';
import { sampleQuestions, roleCategories, categoryColors } from '@/data/questions';
import {
    TrendingUp,
    Clock,
    Target,
    Flame,
    Play,
    ChevronRight,
    Trophy,
    MessageSquare,
    Calendar,
    Star,
    Zap
} from 'lucide-react';
import Link from 'next/link';

const weeklyData = [
    { day: 'Mon', score: 72, interviews: 2 },
    { day: 'Tue', score: 78, interviews: 3 },
    { day: 'Wed', score: 75, interviews: 2 },
    { day: 'Thu', score: 82, interviews: 4 },
    { day: 'Fri', score: 85, interviews: 3 },
    { day: 'Sat', score: 80, interviews: 1 },
    { day: 'Sun', score: 88, interviews: 2 },
];

const upcomingInterviews = [
    { id: 1, type: 'AI Mock Interview', role: 'System Design', time: 'Today, 3:00 PM', company: 'Google Prep' },
    { id: 2, type: 'Peer Practice', role: 'Behavioral', time: 'Tomorrow, 10:00 AM', company: 'Amazon Prep' },
    { id: 3, type: 'Scheduled Interview', role: 'Technical', time: 'Feb 5, 2:00 PM', company: 'Meta' },
];

const achievements = [
    { id: 1, name: 'First Interview', icon: '🎯', earned: true },
    { id: 2, name: '7 Day Streak', icon: '🔥', earned: true },
    { id: 3, name: 'System Design Pro', icon: '🏗️', earned: true },
    { id: 4, name: 'Perfect Score', icon: '💯', earned: false },
    { id: 5, name: '100 Questions', icon: '📚', earned: false },
    { id: 6, name: 'Community Helper', icon: '🤝', earned: false },
];

export default function DashboardPage() {
    const { user } = useStore();
    const recentQuestions = sampleQuestions.slice(0, 5);

    return (
        <DashboardLayout title="Dashboard">
            <div className="space-y-6">
                {/* Welcome Section */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="min-w-0">
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 truncate">
                            Welcome back, {user?.name?.split(' ')[0]}! 👋
                        </h1>
                        <p className="text-gray-400 text-sm sm:text-base">
                            You&apos;re on a {user?.streak}-day streak. Keep it up!
                        </p>
                    </div>
                    <Link
                        href="/interview"
                        className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap flex-shrink-0"
                    >
                        <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span className="text-sm sm:text-base">Start AI Interview</span>
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="p-4 sm:p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 hover:border-violet-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5 hover:-translate-y-0.5 group">
                        <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-violet-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-violet-400" />
                            </div>
                            <span className="text-xs text-green-400 font-medium bg-green-500/10 px-2 py-0.5 rounded-full">+12%</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-white">{user?.averageScore}%</div>
                        <div className="text-xs sm:text-sm text-gray-500">Average Score</div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5 hover:-translate-y-0.5 group">
                        <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                            </div>
                            <span className="text-xs text-green-400 font-medium bg-green-500/10 px-2 py-0.5 rounded-full">+3</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-white">{user?.interviewsCompleted}</div>
                        <div className="text-xs sm:text-sm text-gray-500">Interviews</div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/5 hover:-translate-y-0.5 group">
                        <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                            </div>
                            <span className="text-xs text-orange-400 font-medium bg-orange-500/10 px-2 py-0.5 rounded-full">🔥 Hot!</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-white">{user?.streak} Days</div>
                        <div className="text-xs sm:text-sm text-gray-500">Current Streak</div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 hover:border-green-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5 hover:-translate-y-0.5 group">
                        <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                            </div>
                            <span className="text-xs text-gray-400 bg-gray-500/10 px-2 py-0.5 rounded-full">Goal: 100</span>
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-white">156</div>
                        <div className="text-xs sm:text-sm text-gray-500">Questions Practiced</div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
                    {/* Weekly Progress Chart */}
                    <div className="lg:col-span-2 p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-2">
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-white">Weekly Progress</h3>
                                <p className="text-xs sm:text-sm text-gray-500">Your performance this week</p>
                            </div>
                            <select className="px-3 py-2 bg-[hsl(217,33%,20%)] border border-white/10 rounded-lg text-xs sm:text-sm text-gray-300 outline-none w-fit">
                                <option>This Week</option>
                                <option>Last Week</option>
                                <option>Last Month</option>
                            </select>
                        </div>

                        {/* Simple Chart */}
                        <div className="flex items-end justify-between h-32 sm:h-48 gap-1 sm:gap-2">
                            {weeklyData.map((data, index) => (
                                <div key={data.day} className="flex-1 flex flex-col items-center gap-1 sm:gap-2">
                                    <div className="relative w-full flex flex-col items-center">
                                        <span className="text-[10px] sm:text-xs text-gray-400 mb-1 sm:mb-2">{data.score}%</span>
                                        <div
                                            className="w-full max-w-[30px] sm:max-w-[40px] rounded-t-lg bg-gradient-to-t from-violet-600 to-purple-500 transition-all duration-500"
                                            style={{
                                                height: `${data.score * 1}px`,
                                                opacity: index === weeklyData.length - 1 ? 1 : 0.7
                                            }}
                                        />
                                    </div>
                                    <span className="text-[10px] sm:text-xs text-gray-500">{data.day}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6 pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-violet-500" />
                                <span className="text-xs sm:text-sm text-gray-400">Interview Score</span>
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Interviews */}
                    <div className="p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-4 sm:mb-6">
                            <h3 className="text-base sm:text-lg font-semibold text-white">Upcoming</h3>
                            <Link href="/schedule" className="text-xs sm:text-sm text-violet-400 hover:text-violet-300">
                                View All
                            </Link>
                        </div>

                        <div className="space-y-3">
                            {upcomingInterviews.map((interview) => (
                                <div
                                    key={interview.id}
                                    className="p-3 sm:p-4 rounded-xl bg-[hsl(217,33%,17%)] border border-white/5 hover:border-violet-500/30 transition-colors cursor-pointer"
                                >
                                    <div className="flex items-start justify-between mb-2 gap-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${interview.type.includes('AI') ? 'bg-violet-500/20' :
                                                interview.type.includes('Peer') ? 'bg-cyan-500/20' : 'bg-green-500/20'
                                                }`}>
                                                {interview.type.includes('AI') ? (
                                                    <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-violet-400" />
                                                ) : interview.type.includes('Peer') ? (
                                                    <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
                                                ) : (
                                                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs sm:text-sm font-medium text-white truncate">{interview.type}</p>
                                                <p className="text-[10px] sm:text-xs text-gray-500 truncate">{interview.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-400">
                                            <Clock className="w-3 h-3 flex-shrink-0" />
                                            <span className="truncate">{interview.time}</span>
                                        </div>
                                        <span className="text-[10px] sm:text-xs text-violet-400 truncate">{interview.company}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link href="/schedule" className="w-full mt-4 py-2.5 sm:py-3 border border-dashed border-white/10 rounded-xl text-xs sm:text-sm text-gray-400 hover:text-white hover:border-white/20 transition-colors flex items-center justify-center">
                            + Schedule New Interview
                        </Link>
                    </div>
                </div>

                {/* Quick Actions & Recommended */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {/* Practice by Category */}
                    <div className="p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Practice by Category</h3>
                        <div className="grid grid-cols-2 gap-2 sm:gap-3">
                            {roleCategories.slice(0, 6).map((category) => (
                                <Link
                                    key={category.id}
                                    href={`/questions?category=${category.id}`}
                                    className="p-2.5 sm:p-3 rounded-xl bg-[hsl(217,33%,17%)] border border-white/5 hover:border-violet-500/30 transition-all hover:scale-[1.02]"
                                >
                                    <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{category.icon}</div>
                                    <div className="text-xs sm:text-sm font-medium text-white truncate">{category.name}</div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Recent Questions */}
                    <div className="p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <h3 className="text-base sm:text-lg font-semibold text-white">Recent Questions</h3>
                            <Link href="/questions" className="text-xs sm:text-sm text-violet-400 hover:text-violet-300">
                                View All
                            </Link>
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                            {recentQuestions.map((question) => (
                                <Link
                                    key={question.id}
                                    href={`/questions/${question.id}`}
                                    className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors"
                                >
                                    <div className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-medium flex-shrink-0 ${categoryColors[question.category] || 'bg-gray-500/20 text-gray-400'}`}>
                                        {question.category}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs sm:text-sm text-white truncate">{question.title}</p>
                                    </div>
                                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Achievements */}
                    <div className="p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 md:col-span-2 lg:col-span-1">
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <h3 className="text-base sm:text-lg font-semibold text-white">Achievements</h3>
                            <div className="flex items-center gap-1 text-xs sm:text-sm text-yellow-400">
                                <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                                3/6
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            {achievements.map((achievement) => (
                                <div
                                    key={achievement.id}
                                    className={`p-2.5 sm:p-4 rounded-xl text-center transition-all ${achievement.earned
                                        ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20'
                                        : 'bg-[hsl(217,33%,17%)] border border-white/5 opacity-50'
                                        }`}
                                >
                                    <div className="text-lg sm:text-2xl mb-0.5 sm:mb-1">{achievement.icon}</div>
                                    <div className="text-[10px] sm:text-xs text-gray-400 truncate">{achievement.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Target Companies */}
                <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-base sm:text-lg font-semibold text-white mb-1">Your Target Companies</h3>
                            <p className="text-xs sm:text-sm text-gray-400">Get company-specific preparation materials</p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            {user?.targetCompanies?.map((company) => (
                                <Link
                                    key={company}
                                    href={`/companies/${company.toLowerCase()}`}
                                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 border border-white/10 rounded-lg text-white text-xs sm:text-sm font-medium hover:bg-white/20 transition-colors"
                                >
                                    {company}
                                </Link>
                            ))}
                            <button className="px-3 sm:px-4 py-1.5 sm:py-2 border border-dashed border-white/20 rounded-lg text-gray-400 text-xs sm:text-sm hover:text-white hover:border-white/40 transition-colors">
                                + Add
                            </button>
                        </div>
                    </div>
                </div>

                {/* Daily Tip */}
                <div className="p-4 sm:p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                            <Star className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div className="min-w-0">
                            <h4 className="text-base sm:text-lg font-semibold text-white mb-1">💡 Tip of the Day</h4>
                            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                                When answering behavioral questions, use the <span className="text-violet-400 font-medium">STAR method</span> (Situation, Task, Action, Result)
                                to structure your responses clearly.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Motivation Section */}
                <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                                <Trophy className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                            </div>
                            <div>
                                <h4 className="text-base sm:text-lg font-semibold text-white">You&apos;re doing great! 🎉</h4>
                                <p className="text-xs sm:text-sm text-gray-400">You&apos;ve completed 24 interviews this month.</p>
                            </div>
                        </div>
                        <Link
                            href="/analytics"
                            className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-green-500/20 text-green-400 font-medium rounded-xl hover:bg-green-500/30 transition-colors text-sm"
                        >
                            <TrendingUp className="w-4 h-4" />
                            View Progress
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
