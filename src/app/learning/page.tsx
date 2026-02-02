'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import {
    Sparkles,
    BookOpen,
    Video,
    FileText,
    CheckCircle2,
    Lock,
    Play,
    Clock,
    Trophy,
    Target,
    ChevronRight,
    Star
} from 'lucide-react';

interface Module {
    id: number;
    title: string;
    description: string;
    duration: number;
    type: 'video' | 'article' | 'quiz' | 'practice';
    completed: boolean;
    locked: boolean;
}

interface LearningPath {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string;
    progress: number;
    totalModules: number;
    estimatedTime: string;
    modules: Module[];
}

const learningPaths: LearningPath[] = [
    {
        id: 'swe-fundamentals',
        name: 'Software Engineer Fundamentals',
        description: 'Master the core concepts needed for any software engineering interview',
        icon: '💻',
        color: 'from-violet-500 to-purple-600',
        progress: 65,
        totalModules: 12,
        estimatedTime: '8 hours',
        modules: [
            { id: 1, title: 'Data Structures Overview', description: 'Arrays, Linked Lists, Stacks, Queues', duration: 30, type: 'video', completed: true, locked: false },
            { id: 2, title: 'Time Complexity Analysis', description: 'Big O notation and space complexity', duration: 25, type: 'video', completed: true, locked: false },
            { id: 3, title: 'Arrays & Strings Problems', description: 'Common patterns and solutions', duration: 45, type: 'practice', completed: true, locked: false },
            { id: 4, title: 'Trees and Graphs', description: 'Traversal algorithms and implementations', duration: 40, type: 'video', completed: true, locked: false },
            { id: 5, title: 'Dynamic Programming Basics', description: 'Memoization and tabulation', duration: 35, type: 'video', completed: false, locked: false },
            { id: 6, title: 'DP Practice Problems', description: '10 essential DP problems', duration: 60, type: 'practice', completed: false, locked: false },
            { id: 7, title: 'System Design Introduction', description: 'Basic concepts and terminology', duration: 30, type: 'video', completed: false, locked: true },
            { id: 8, title: 'Designing Scalable Systems', description: 'Load balancing, caching, databases', duration: 45, type: 'video', completed: false, locked: true },
        ]
    },
    {
        id: 'behavioral',
        name: 'Behavioral Interview Mastery',
        description: 'Learn to tell compelling stories about your experience',
        icon: '💬',
        color: 'from-cyan-500 to-blue-600',
        progress: 40,
        totalModules: 8,
        estimatedTime: '5 hours',
        modules: [
            { id: 1, title: 'The STAR Method', description: 'Structure your answers effectively', duration: 20, type: 'video', completed: true, locked: false },
            { id: 2, title: 'Common Behavioral Questions', description: '20 most asked questions', duration: 30, type: 'article', completed: true, locked: false },
            { id: 3, title: 'Crafting Your Stories', description: 'Create a story bank', duration: 45, type: 'practice', completed: true, locked: false },
            { id: 4, title: 'Leadership Questions', description: 'Demonstrate impact and influence', duration: 25, type: 'video', completed: false, locked: false },
            { id: 5, title: 'Handling Failure Questions', description: 'Turn negatives into positives', duration: 20, type: 'video', completed: false, locked: false },
        ]
    },
    {
        id: 'system-design',
        name: 'System Design Deep Dive',
        description: 'Design scalable systems from scratch',
        icon: '🏗️',
        color: 'from-orange-500 to-red-600',
        progress: 20,
        totalModules: 10,
        estimatedTime: '12 hours',
        modules: [
            { id: 1, title: 'System Design Framework', description: 'A structured approach', duration: 30, type: 'video', completed: true, locked: false },
            { id: 2, title: 'Scalability Fundamentals', description: 'Horizontal vs vertical scaling', duration: 35, type: 'video', completed: true, locked: false },
            { id: 3, title: 'Database Design', description: 'SQL vs NoSQL, sharding, replication', duration: 40, type: 'video', completed: false, locked: false },
            { id: 4, title: 'Design URL Shortener', description: 'Complete walkthrough', duration: 60, type: 'practice', completed: false, locked: true },
        ]
    }
];

export default function LearningPage() {
    const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
    const [activeModuleId, setActiveModuleId] = useState<number | null>(null);

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'video': return Video;
            case 'article': return FileText;
            case 'quiz': return Target;
            case 'practice': return Play;
            default: return BookOpen;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'video': return 'bg-violet-500/20 text-violet-400';
            case 'article': return 'bg-cyan-500/20 text-cyan-400';
            case 'quiz': return 'bg-yellow-500/20 text-yellow-400';
            case 'practice': return 'bg-green-500/20 text-green-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <DashboardLayout title="Learning Path">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">Personalized Learning Paths</h1>
                        <p className="text-gray-400">Structured courses to help you prepare systematically</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-400">
                            <Trophy className="w-4 h-4 text-yellow-400" />
                            <span>3 Paths Started</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span>12 Modules Completed</span>
                        </div>
                    </div>
                </div>

                {/* Learning Paths Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {learningPaths.map((path) => (
                        <div
                            key={path.id}
                            onClick={() => setSelectedPath(path)}
                            className={`p-6 rounded-2xl border cursor-pointer transition-all hover:scale-[1.02] ${selectedPath?.id === path.id
                                    ? 'bg-violet-500/10 border-violet-500/50'
                                    : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/20'
                                }`}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center text-2xl`}>
                                    {path.icon}
                                </div>
                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <Clock className="w-4 h-4" />
                                    {path.estimatedTime}
                                </div>
                            </div>

                            <h3 className="text-lg font-semibold text-white mb-2">{path.name}</h3>
                            <p className="text-sm text-gray-400 mb-4">{path.description}</p>

                            <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-500">{path.progress}% Complete</span>
                                    <span className="text-gray-500">{Math.round(path.totalModules * path.progress / 100)}/{path.totalModules} modules</span>
                                </div>
                                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${path.color} rounded-full transition-all`}
                                        style={{ width: `${path.progress}%` }}
                                    />
                                </div>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-white/5 rounded-lg text-white text-sm font-medium hover:bg-white/10 transition-colors">
                                {path.progress > 0 ? 'Continue' : 'Start'} Learning
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Selected Path Modules */}
                {selectedPath && (
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedPath.color} flex items-center justify-center text-xl`}>
                                    {selectedPath.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{selectedPath.name}</h3>
                                    <p className="text-sm text-gray-500">{selectedPath.totalModules} modules • {selectedPath.estimatedTime}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedPath(null)}
                                className="text-sm text-gray-400 hover:text-white"
                            >
                                Close
                            </button>
                        </div>

                        <div className="space-y-3">
                            {selectedPath.modules.map((module, index) => {
                                const TypeIcon = getTypeIcon(module.type);
                                return (
                                    <div
                                        key={module.id}
                                        className={`flex items-center gap-4 p-4 rounded-xl transition-all ${module.locked
                                                ? 'bg-[hsl(217,33%,12%)] opacity-50 cursor-not-allowed'
                                                : module.completed
                                                    ? 'bg-green-500/5 border border-green-500/20 cursor-pointer'
                                                    : 'bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] cursor-pointer'
                                            }`}
                                        onClick={() => !module.locked && setActiveModuleId(module.id)}
                                    >
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[hsl(217,33%,20%)] text-sm font-medium text-gray-400">
                                            {module.completed ? (
                                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                            ) : module.locked ? (
                                                <Lock className="w-4 h-4" />
                                            ) : (
                                                index + 1
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-medium text-white">{module.title}</span>
                                                <span className={`px-2 py-0.5 rounded text-xs ${getTypeColor(module.type)}`}>
                                                    {module.type}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-500">{module.description}</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-500">{module.duration} min</span>
                                            {!module.locked && !module.completed && (
                                                <button className="px-4 py-2 bg-violet-500/20 text-violet-400 rounded-lg text-sm font-medium hover:bg-violet-500/30 transition-colors">
                                                    Start
                                                </button>
                                            )}
                                            {module.completed && (
                                                <button className="px-4 py-2 bg-white/5 text-gray-400 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                                                    Review
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Recommended Section */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-2">AI Recommendation</h4>
                            <p className="text-gray-400 mb-4">
                                Based on your recent performance, we recommend focusing on <strong className="text-violet-400">Dynamic Programming</strong> next.
                                Your coding skills are strong, but DP problems could use more practice.
                            </p>
                            <button className="flex items-center gap-2 px-4 py-2 bg-violet-500/20 text-violet-400 rounded-lg text-sm font-medium hover:bg-violet-500/30 transition-colors">
                                <Play className="w-4 h-4" />
                                Start DP Module
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
