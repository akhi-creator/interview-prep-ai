'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import {
    Search,
    Star,
    Users,
    DollarSign,
    ChevronRight,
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

    const filteredCompanies = allCompanies.filter(company =>
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.industry.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getDifficultyStars = (difficulty: number) => {
        return Array(5).fill(0).map((_, i) => (
            <Star
                key={i}
                className={`w-3 h-3 ${i < difficulty ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
            />
        ));
    };

    return (
        <DashboardLayout title="Companies">
            <div className="space-y-6">
                {/* Mobile: Selected Company Header */}
                <div className="lg:hidden">
                    {selectedCompany && (
                        <div className="p-4 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-[hsl(217,33%,20%)] flex items-center justify-center text-2xl flex-shrink-0">
                                    {selectedCompany.logo}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h2 className="text-lg font-bold text-white truncate">{selectedCompany.name}</h2>
                                    <p className="text-sm text-gray-400 truncate">{selectedCompany.industry}</p>
                                </div>
                                <Link
                                    href={`/interview?company=${selectedCompany.id}`}
                                    className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-semibold rounded-lg whitespace-nowrap"
                                >
                                    Start
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Company List - Left Side */}
                    <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
                        {/* Search */}
                        <div className="relative mb-4 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-violet-400 transition-colors" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search companies..."
                                className="w-full pl-12 pr-4 py-3.5 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 focus:shadow-lg focus:shadow-violet-500/10 transition-all"
                            />
                        </div>

                        {/* Company Cards */}
                        <div className="space-y-2 max-h-[60vh] lg:max-h-[calc(100vh-200px)] overflow-y-auto pr-1">
                            {filteredCompanies.map((company) => (
                                <button
                                    key={company.id}
                                    onClick={() => setSelectedCompany(company)}
                                    className={`w-full p-4 rounded-xl border text-left transition-all duration-200 ${selectedCompany?.id === company.id
                                        ? 'bg-violet-500/10 border-violet-500/50 shadow-lg shadow-violet-500/10'
                                        : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/20 hover:bg-[hsl(217,33%,15%)]'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-11 h-11 rounded-xl ${selectedCompany?.id === company.id ? 'bg-violet-500/20' : 'bg-[hsl(217,33%,20%)]'} flex items-center justify-center text-xl flex-shrink-0 transition-colors`}>
                                            {company.logo}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-semibold text-white text-sm truncate">{company.name}</div>
                                            <div className="text-xs text-gray-500 truncate">{company.industry}</div>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <div className="flex gap-0.5">{getDifficultyStars(company.difficulty)}</div>
                                            <div className="text-xs text-gray-500 mt-0.5">{company.questionsCount}q</div>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Company Details - Right Side */}
                    {selectedCompany && (
                        <div className="flex-1 space-y-4 min-w-0">
                            {/* Header - Desktop */}
                            <div className="hidden lg:block p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <div className="flex items-start justify-between gap-4 mb-5">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-14 h-14 rounded-xl bg-[hsl(217,33%,20%)] flex items-center justify-center text-3xl flex-shrink-0">
                                            {selectedCompany.logo}
                                        </div>
                                        <div className="min-w-0">
                                            <h1 className="text-xl font-bold text-white truncate">{selectedCompany.name}</h1>
                                            <p className="text-gray-400 text-sm truncate">{selectedCompany.industry}</p>
                                        </div>
                                    </div>
                                    <Link
                                        href={`/interview?company=${selectedCompany.id}`}
                                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap flex-shrink-0"
                                    >
                                        <Target className="w-4 h-4" />
                                        Start Prep
                                    </Link>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                                    <div className="p-3 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                            <Star className="w-3 h-3" />
                                            Difficulty
                                        </div>
                                        <div className="flex gap-0.5">{getDifficultyStars(selectedCompany.difficulty)}</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                            <Users className="w-3 h-3" />
                                            Employees
                                        </div>
                                        <div className="text-white font-semibold text-sm truncate">{selectedCompany.employees}</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                            <DollarSign className="w-3 h-3" />
                                            Salary
                                        </div>
                                        <div className="text-white font-semibold text-sm truncate">{selectedCompany.avgSalary}</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                                            <Clock className="w-3 h-3" />
                                            Prep Time
                                        </div>
                                        <div className="text-white font-semibold text-sm">{selectedCompany.prepTime}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Interview Process */}
                            <div className="p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="text-base font-semibold text-white mb-3">Interview Process</h3>
                                <div className="flex items-center gap-1 flex-wrap">
                                    {['Phone Screen', 'Technical', 'System Design', 'Behavioral', 'Team Match'].slice(0, selectedCompany.interviewRounds).map((round, index) => (
                                        <div key={index} className="flex items-center">
                                            <div className="px-3 py-1.5 rounded-lg bg-[hsl(217,33%,17%)] text-white text-xs font-medium">
                                                {index + 1}. {round}
                                            </div>
                                            {index < selectedCompany.interviewRounds - 1 && (
                                                <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Two Column Layout */}
                            <div className="grid md:grid-cols-2 gap-4">
                                {/* Top Categories */}
                                <div className="p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                    <h3 className="text-base font-semibold text-white mb-3">Top Categories</h3>
                                    <div className="space-y-2">
                                        {selectedCompany.topCategories.map((category, index) => (
                                            <div key={category} className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold
                                                        ${index === 0 ? 'bg-violet-500/20 text-violet-400' :
                                                            index === 1 ? 'bg-cyan-500/20 text-cyan-400' :
                                                                'bg-orange-500/20 text-orange-400'}`}>
                                                        {index + 1}
                                                    </div>
                                                    <span className="text-white text-sm">{category}</span>
                                                </div>
                                                <Link
                                                    href={`/questions?category=${category.toLowerCase()}`}
                                                    className="text-xs text-violet-400 hover:text-violet-300"
                                                >
                                                    Practice
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Company Culture */}
                                <div className="p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                    <h3 className="text-base font-semibold text-white mb-3">Culture</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedCompany.culture.map((value) => (
                                            <span
                                                key={value}
                                                className="px-3 py-1 rounded-full bg-[hsl(217,33%,20%)] text-gray-300 text-xs"
                                            >
                                                {value}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Preparation Tips */}
                            <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                                <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                                    <BookOpen className="w-4 h-4 text-violet-400" />
                                    Preparation Tips
                                </h3>
                                <ul className="space-y-2">
                                    {selectedCompany.tips.map((tip, index) => (
                                        <li key={index} className="flex items-start gap-2 text-gray-300 text-sm">
                                            <span className="w-5 h-5 rounded-full bg-violet-500/20 flex items-center justify-center text-xs text-violet-400 flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="leading-relaxed">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Practice Questions */}
                            <div className="p-5 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-base font-semibold text-white">Popular Questions</h3>
                                    <Link
                                        href={`/questions?company=${selectedCompany.id}`}
                                        className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
                                    >
                                        All ({selectedCompany.questionsCount}) <ExternalLink className="w-3 h-3" />
                                    </Link>
                                </div>
                                <div className="space-y-2">
                                    {[
                                        { title: 'Design a distributed cache system', category: 'System Design', difficulty: 'hard' },
                                        { title: 'Tell me about a time you failed', category: 'Behavioral', difficulty: 'medium' },
                                        { title: 'Implement an LRU cache', category: 'Coding', difficulty: 'medium' },
                                    ].map((question, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 rounded-xl bg-[hsl(217,33%,17%)] hover:bg-[hsl(217,33%,20%)] transition-colors cursor-pointer gap-3"
                                        >
                                            <div className="flex items-center gap-2 min-w-0 flex-1">
                                                <div className={`px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 ${question.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                                                    question.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                        'bg-red-500/20 text-red-400'
                                                    }`}>
                                                    {question.difficulty}
                                                </div>
                                                <span className="text-white text-sm truncate">{question.title}</span>
                                            </div>
                                            <span className="text-xs text-gray-500 flex-shrink-0">{question.category}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
