'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { companies } from '@/data/questions';
import {
    Search,
    Star,
    Users,
    DollarSign,
    TrendingUp,
    ChevronRight,
    Building2,
    ExternalLink,
    BookOpen,
    Target,
    Clock
} from 'lucide-react';
import Link from 'next/link';

const allCompanies = [
    {
        id: 'google',
        name: 'Google',
        logo: '🔵',
        industry: 'Technology',
        employees: '150,000+',
        rating: 4.5,
        difficulty: 5,
        avgSalary: '$180K - $400K',
        interviewRounds: 5,
        prepTime: '4-6 weeks',
        questionsCount: 250,
        topCategories: ['Coding', 'System Design', 'Behavioral'],
        culture: ['Innovation', 'Work-life balance', 'Transparency'],
        tips: ['Focus on data structures and algorithms', 'Practice system design extensively', 'Prepare for Googleyness questions']
    },
    {
        id: 'meta',
        name: 'Meta',
        logo: '🔷',
        industry: 'Technology',
        employees: '80,000+',
        rating: 4.3,
        difficulty: 5,
        avgSalary: '$175K - $380K',
        interviewRounds: 4,
        prepTime: '4-5 weeks',
        questionsCount: 200,
        topCategories: ['Coding', 'System Design', 'Behavioral'],
        culture: ['Move fast', 'Be bold', 'Focus on impact'],
        tips: ['Strong focus on coding efficiency', 'Know their product suite well', 'Prepare for scale questions']
    },
    {
        id: 'amazon',
        name: 'Amazon',
        logo: '🟠',
        industry: 'E-commerce / Cloud',
        employees: '1,500,000+',
        rating: 4.0,
        difficulty: 4,
        avgSalary: '$160K - $350K',
        interviewRounds: 5,
        prepTime: '3-5 weeks',
        questionsCount: 300,
        topCategories: ['Leadership Principles', 'Behavioral', 'System Design'],
        culture: ['Customer obsession', 'Ownership', 'Frugality'],
        tips: ['Master all 16 Leadership Principles', 'Use STAR method extensively', 'Think about scale and cost']
    },
    {
        id: 'microsoft',
        name: 'Microsoft',
        logo: '🟦',
        industry: 'Technology',
        employees: '220,000+',
        rating: 4.4,
        difficulty: 4,
        avgSalary: '$150K - $350K',
        interviewRounds: 4,
        prepTime: '3-4 weeks',
        questionsCount: 180,
        topCategories: ['Coding', 'System Design', 'Behavioral'],
        culture: ['Growth mindset', 'Diversity', 'Innovation'],
        tips: ['Focus on problem-solving approach', 'Know their cloud offerings', 'Prepare collaborative scenarios']
    },
    {
        id: 'apple',
        name: 'Apple',
        logo: '⚪',
        industry: 'Technology',
        employees: '160,000+',
        rating: 4.2,
        difficulty: 5,
        avgSalary: '$170K - $400K',
        interviewRounds: 5,
        prepTime: '4-6 weeks',
        questionsCount: 150,
        topCategories: ['Technical', 'Design', 'Behavioral'],
        culture: ['Secrecy', 'Excellence', 'Innovation'],
        tips: ['Deep technical knowledge required', 'Attention to detail matters', 'Understand their design philosophy']
    },
    {
        id: 'netflix',
        name: 'Netflix',
        logo: '🔴',
        industry: 'Entertainment / Technology',
        employees: '12,000+',
        rating: 4.3,
        difficulty: 5,
        avgSalary: '$200K - $450K',
        interviewRounds: 6,
        prepTime: '4-5 weeks',
        questionsCount: 100,
        topCategories: ['Culture Fit', 'Technical', 'Leadership'],
        culture: ['Freedom & Responsibility', 'High performance', 'Candor'],
        tips: ['Read the Netflix Culture Deck', 'Prepare for values-based questions', 'Show strong ownership examples']
    },
    {
        id: 'stripe',
        name: 'Stripe',
        logo: '💜',
        industry: 'FinTech',
        employees: '8,000+',
        rating: 4.5,
        difficulty: 5,
        avgSalary: '$180K - $400K',
        interviewRounds: 4,
        prepTime: '3-5 weeks',
        questionsCount: 80,
        topCategories: ['Coding', 'System Design', 'Technical'],
        culture: ['User focus', 'Rigor', 'Ambition'],
        tips: ['Strong focus on code quality', 'Understand payments domain', 'Practice designing APIs']
    },
    {
        id: 'airbnb',
        name: 'Airbnb',
        logo: '🏠',
        industry: 'Travel / Technology',
        employees: '6,000+',
        rating: 4.4,
        difficulty: 4,
        avgSalary: '$165K - $350K',
        interviewRounds: 5,
        prepTime: '3-4 weeks',
        questionsCount: 90,
        topCategories: ['Behavioral', 'Coding', 'Culture'],
        culture: ['Belonging', 'Creativity', 'Entrepreneurship'],
        tips: ['Strong emphasis on culture fit', 'Know the product deeply', 'Prepare hospitality scenarios']
    }
];

export default function CompaniesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCompany, setSelectedCompany] = useState(allCompanies[0]);
    const [sortBy, setSortBy] = useState('name');

    const filteredCompanies = allCompanies.filter(company =>
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.industry.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getDifficultyStars = (difficulty: number) => {
        return Array(5).fill(0).map((_, i) => (
            <Star
                key={i}
                className={`w-4 h-4 ${i < difficulty ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
            />
        ));
    };

    return (
        <DashboardLayout title="Companies">
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Company List */}
                <div className="lg:w-96">
                    {/* Search */}
                    <div className="relative mb-4">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search companies..."
                            className="w-full pl-12 pr-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                        />
                    </div>

                    {/* Company Cards */}
                    <div className="space-y-3 max-h-[calc(100vh-240px)] overflow-y-auto pr-2">
                        {filteredCompanies.map((company) => (
                            <button
                                key={company.id}
                                onClick={() => setSelectedCompany(company)}
                                className={`w-full p-4 rounded-xl border text-left transition-all ${selectedCompany?.id === company.id
                                        ? 'bg-violet-500/10 border-violet-500/50'
                                        : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-[hsl(217,33%,20%)] flex items-center justify-center text-2xl">
                                        {company.logo}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-semibold text-white">{company.name}</div>
                                        <div className="text-sm text-gray-500">{company.industry}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex">{getDifficultyStars(company.difficulty)}</div>
                                        <div className="text-xs text-gray-500 mt-1">{company.questionsCount} questions</div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Company Details */}
                {selectedCompany && (
                    <div className="flex-1 space-y-6">
                        {/* Header */}
                        <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-2xl bg-[hsl(217,33%,20%)] flex items-center justify-center text-4xl">
                                        {selectedCompany.logo}
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-white">{selectedCompany.name}</h1>
                                        <p className="text-gray-400">{selectedCompany.industry}</p>
                                    </div>
                                </div>
                                <Link
                                    href={`/interview?company=${selectedCompany.id}`}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                                >
                                    <Target className="w-4 h-4" />
                                    Start Prep
                                </Link>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                        <Star className="w-4 h-4" />
                                        Difficulty
                                    </div>
                                    <div className="flex">{getDifficultyStars(selectedCompany.difficulty)}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                        <Users className="w-4 h-4" />
                                        Employees
                                    </div>
                                    <div className="text-white font-semibold">{selectedCompany.employees}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                        <DollarSign className="w-4 h-4" />
                                        Salary Range
                                    </div>
                                    <div className="text-white font-semibold">{selectedCompany.avgSalary}</div>
                                </div>
                                <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                                        <Clock className="w-4 h-4" />
                                        Prep Time
                                    </div>
                                    <div className="text-white font-semibold">{selectedCompany.prepTime}</div>
                                </div>
                            </div>
                        </div>

                        {/* Interview Process */}
                        <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <h3 className="text-lg font-semibold text-white mb-4">Interview Process</h3>
                            <div className="flex items-center gap-2 flex-wrap">
                                {['Phone Screen', 'Technical Interview', 'System Design', 'Behavioral', 'Team Matching'].slice(0, selectedCompany.interviewRounds).map((round, index) => (
                                    <div key={index} className="flex items-center">
                                        <div className="px-4 py-2 rounded-lg bg-[hsl(217,33%,17%)] text-white text-sm font-medium">
                                            {index + 1}. {round}
                                        </div>
                                        {index < selectedCompany.interviewRounds - 1 && (
                                            <ChevronRight className="w-4 h-4 text-gray-600 mx-1" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Two Column Layout */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Top Categories */}
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="text-lg font-semibold text-white mb-4">Top Question Categories</h3>
                                <div className="space-y-3">
                                    {selectedCompany.topCategories.map((category, index) => (
                                        <div key={category} className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
                          ${index === 0 ? 'bg-violet-500/20 text-violet-400' :
                                                        index === 1 ? 'bg-cyan-500/20 text-cyan-400' :
                                                            'bg-orange-500/20 text-orange-400'}`}>
                                                    {index + 1}
                                                </div>
                                                <span className="text-white">{category}</span>
                                            </div>
                                            <Link
                                                href={`/questions?category=${category.toLowerCase()}`}
                                                className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1"
                                            >
                                                Practice <ChevronRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Company Culture */}
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="text-lg font-semibold text-white mb-4">Company Culture</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedCompany.culture.map((value) => (
                                        <span
                                            key={value}
                                            className="px-3 py-1.5 rounded-full bg-[hsl(217,33%,20%)] text-gray-300 text-sm"
                                        >
                                            {value}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Preparation Tips */}
                        <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-violet-400" />
                                Preparation Tips
                            </h3>
                            <ul className="space-y-3">
                                {selectedCompany.tips.map((tip, index) => (
                                    <li key={index} className="flex items-start gap-3 text-gray-300">
                                        <span className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center text-xs text-violet-400 flex-shrink-0">
                                            {index + 1}
                                        </span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Practice Questions */}
                        <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-white">Popular Questions</h3>
                                <Link
                                    href={`/questions?company=${selectedCompany.id}`}
                                    className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1"
                                >
                                    View All ({selectedCompany.questionsCount}) <ExternalLink className="w-4 h-4" />
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { title: 'Design a distributed cache system', category: 'System Design', difficulty: 'hard' },
                                    { title: 'Tell me about a time you failed', category: 'Behavioral', difficulty: 'medium' },
                                    { title: 'Implement an LRU cache', category: 'Coding', difficulty: 'medium' },
                                ].map((question, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`px-2 py-0.5 rounded text-xs font-medium ${question.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                                                    question.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-red-500/20 text-red-400'
                                                }`}>
                                                {question.difficulty}
                                            </div>
                                            <span className="text-white">{question.title}</span>
                                        </div>
                                        <span className="text-sm text-gray-500">{question.category}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
