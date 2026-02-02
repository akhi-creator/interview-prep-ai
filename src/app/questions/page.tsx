'use client';

import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { sampleQuestions, categoryColors, difficultyColors, roleCategories } from '@/data/questions';
import { Question } from '@/types';
import {
    Search,
    Filter,
    ChevronDown,
    Clock,
    Star,
    Play,
    Building2,
    BookmarkPlus,
    ChevronRight,
    X,
    CheckCircle2,
    Tag
} from 'lucide-react';
import Link from 'next/link';

const categories = [
    { id: 'all', name: 'All Questions' },
    { id: 'behavioral', name: 'Behavioral' },
    { id: 'technical', name: 'Technical' },
    { id: 'system-design', name: 'System Design' },
    { id: 'coding', name: 'Coding' },
    { id: 'product', name: 'Product' },
    { id: 'case-study', name: 'Case Study' },
    { id: 'leadership', name: 'Leadership' }
];

const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'easy', name: 'Easy', color: 'text-green-400' },
    { id: 'medium', name: 'Medium', color: 'text-yellow-400' },
    { id: 'hard', name: 'Hard', color: 'text-red-400' }
];

export default function QuestionsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');
    const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
    const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(new Set());
    const [showFilters, setShowFilters] = useState(false);

    const filteredQuestions = useMemo(() => {
        return sampleQuestions.filter(question => {
            const matchesSearch = searchQuery === '' ||
                question.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                question.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                question.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory = selectedCategory === 'all' || question.category === selectedCategory;
            const matchesDifficulty = selectedDifficulty === 'all' || question.difficulty === selectedDifficulty;

            return matchesSearch && matchesCategory && matchesDifficulty;
        });
    }, [searchQuery, selectedCategory, selectedDifficulty]);

    const toggleBookmark = (questionId: string) => {
        setBookmarkedQuestions(prev => {
            const newSet = new Set(prev);
            if (newSet.has(questionId)) {
                newSet.delete(questionId);
            } else {
                newSet.add(questionId);
            }
            return newSet;
        });
    };

    const getDifficultyBadge = (difficulty: string) => {
        switch (difficulty) {
            case 'easy':
                return 'bg-green-500/20 text-green-400';
            case 'medium':
                return 'bg-yellow-500/20 text-yellow-400';
            case 'hard':
                return 'bg-red-500/20 text-red-400';
            default:
                return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <DashboardLayout title="Question Bank">
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Main Content */}
                <div className="flex-1">
                    {/* Search and Filters */}
                    <div className="mb-6">
                        <div className="flex flex-col sm:flex-row gap-4 mb-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search questions by title, description, or tags..."
                                    className="w-full pl-12 pr-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                                />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center gap-2 px-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors sm:hidden"
                            >
                                <Filter className="w-5 h-5" />
                                Filters
                            </button>
                        </div>

                        {/* Category Tabs */}
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id)}
                                    className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${selectedCategory === category.id
                                            ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                            : 'bg-[hsl(217,33%,14%)] text-gray-400 border border-white/5 hover:text-white'
                                        }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Difficulty Filter */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-sm text-gray-500">Difficulty:</span>
                        <div className="flex gap-2">
                            {difficulties.map((diff) => (
                                <button
                                    key={diff.id}
                                    onClick={() => setSelectedDifficulty(diff.id)}
                                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${selectedDifficulty === diff.id
                                            ? 'bg-violet-500/20 text-white border border-violet-500/30'
                                            : 'bg-[hsl(217,33%,17%)] text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {diff.name}
                                </button>
                            ))}
                        </div>
                        <div className="ml-auto text-sm text-gray-500">
                            {filteredQuestions.length} questions found
                        </div>
                    </div>

                    {/* Questions List */}
                    <div className="space-y-4">
                        {filteredQuestions.map((question) => (
                            <div
                                key={question.id}
                                onClick={() => setSelectedQuestion(question)}
                                className={`p-5 rounded-xl bg-[hsl(217,33%,14%)] border transition-all cursor-pointer ${selectedQuestion?.id === question.id
                                        ? 'border-violet-500/50 ring-2 ring-violet-500/20'
                                        : 'border-white/5 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColors[question.category] || 'bg-gray-500/20 text-gray-400'}`}>
                                                {question.category}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyBadge(question.difficulty)}`}>
                                                {question.difficulty}
                                            </span>
                                            {question.company && (
                                                <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-blue-500/20 text-blue-400">
                                                    <Building2 className="w-3 h-3" />
                                                    {question.company}
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-lg font-semibold text-white mb-1">{question.title}</h3>
                                        <p className="text-gray-400 text-sm line-clamp-2">{question.description}</p>

                                        <div className="flex items-center gap-4 mt-3">
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Clock className="w-4 h-4" />
                                                {question.expectedDuration} min
                                            </div>
                                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                                <Tag className="w-4 h-4" />
                                                {question.tags.slice(0, 3).join(', ')}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleBookmark(question.id);
                                            }}
                                            className={`p-2 rounded-lg transition-colors ${bookmarkedQuestions.has(question.id)
                                                    ? 'bg-yellow-500/20 text-yellow-400'
                                                    : 'bg-[hsl(217,33%,17%)] text-gray-500 hover:text-white'
                                                }`}
                                        >
                                            <Star className={`w-5 h-5 ${bookmarkedQuestions.has(question.id) ? 'fill-current' : ''}`} />
                                        </button>
                                        <Link
                                            href={`/interview?question=${question.id}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="p-2 rounded-lg bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 transition-colors"
                                        >
                                            <Play className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredQuestions.length === 0 && (
                        <div className="text-center py-12">
                            <div className="text-gray-500 text-lg mb-2">No questions found</div>
                            <p className="text-gray-600">Try adjusting your filters or search query</p>
                        </div>
                    )}
                </div>

                {/* Question Detail Panel */}
                {selectedQuestion && (
                    <div className="lg:w-96 lg:sticky lg:top-24 lg:h-fit">
                        <div className="p-6 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColors[selectedQuestion.category]}`}>
                                        {selectedQuestion.category}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyBadge(selectedQuestion.difficulty)}`}>
                                        {selectedQuestion.difficulty}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setSelectedQuestion(null)}
                                    className="p-1 rounded hover:bg-white/5 text-gray-500"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <h3 className="text-xl font-semibold text-white mb-2">{selectedQuestion.title}</h3>
                            <p className="text-gray-400 mb-4">{selectedQuestion.description}</p>

                            {selectedQuestion.company && (
                                <div className="flex items-center gap-2 mb-4 text-sm text-blue-400">
                                    <Building2 className="w-4 h-4" />
                                    Commonly asked at {selectedQuestion.company}
                                </div>
                            )}

                            <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {selectedQuestion.expectedDuration} min expected
                                </div>
                            </div>

                            {/* Tips */}
                            {selectedQuestion.tips && selectedQuestion.tips.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                                        Tips for Answering
                                    </h4>
                                    <ul className="space-y-2">
                                        {selectedQuestion.tips.map((tip, index) => (
                                            <li key={index} className="flex items-start gap-2 text-sm text-gray-400">
                                                <span className="text-green-400 mt-0.5">•</span>
                                                {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Sample Answer */}
                            {selectedQuestion.sampleAnswer && (
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-white mb-3">Sample Answer</h4>
                                    <div className="p-4 rounded-lg bg-[hsl(217,33%,17%)] text-sm text-gray-400">
                                        {selectedQuestion.sampleAnswer}
                                    </div>
                                </div>
                            )}

                            {/* Follow-up Questions */}
                            {selectedQuestion.followUpQuestions && selectedQuestion.followUpQuestions.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-white mb-3">Possible Follow-ups</h4>
                                    <ul className="space-y-2">
                                        {selectedQuestion.followUpQuestions.map((question, index) => (
                                            <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
                                                <ChevronRight className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                                                {question}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedQuestion.tags.map((tag) => (
                                    <span key={tag} className="px-2 py-1 rounded text-xs bg-[hsl(217,33%,20%)] text-gray-400">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <Link
                                    href={`/interview?question=${selectedQuestion.id}`}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                                >
                                    <Play className="w-5 h-5" />
                                    Practice Now
                                </Link>
                                <button
                                    onClick={() => toggleBookmark(selectedQuestion.id)}
                                    className={`p-3 rounded-xl border transition-colors ${bookmarkedQuestions.has(selectedQuestion.id)
                                            ? 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400'
                                            : 'border-white/10 text-gray-400 hover:text-white'
                                        }`}
                                >
                                    <BookmarkPlus className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
