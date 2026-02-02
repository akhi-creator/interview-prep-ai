'use client';

import { useState, useRef } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import {
    Upload,
    FileText,
    CheckCircle2,
    AlertCircle,
    Lightbulb,
    Download,
    RefreshCw,
    Sparkles,
    Target,
    Award,
    TrendingUp,
    AlertTriangle,
    Info
} from 'lucide-react';

interface ResumeSection {
    name: string;
    score: number;
    feedback: string[];
    suggestions: string[];
}

const sampleAnalysis: ResumeSection[] = [
    {
        name: 'Contact Information',
        score: 95,
        feedback: ['Email and phone number are clearly visible', 'LinkedIn profile is included'],
        suggestions: ['Consider adding your GitHub profile']
    },
    {
        name: 'Professional Summary',
        score: 78,
        feedback: ['Good summary of experience', 'Mentions key skills'],
        suggestions: ['Add specific metrics and achievements', 'Tailor it more to your target role', 'Keep it under 3 sentences']
    },
    {
        name: 'Work Experience',
        score: 82,
        feedback: ['Clear job titles and dates', 'Good use of action verbs'],
        suggestions: ['Quantify achievements with numbers', 'Add more technical details for recent roles', 'Remove positions older than 10 years']
    },
    {
        name: 'Skills',
        score: 90,
        feedback: ['Comprehensive technical skills list', 'Well-organized categories'],
        suggestions: ['Add proficiency levels', 'Include more soft skills']
    },
    {
        name: 'Education',
        score: 100,
        feedback: ['Degree and institution clearly stated', 'Relevant coursework included'],
        suggestions: []
    },
    {
        name: 'Projects',
        score: 70,
        feedback: ['Shows hands-on experience'],
        suggestions: ['Add links to live demos or GitHub repos', 'Describe the impact of each project', 'Include technologies used']
    }
];

const keywords = {
    present: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'System Design', 'Agile', 'Leadership'],
    missing: ['TypeScript', 'Docker', 'Kubernetes', 'CI/CD', 'GraphQL', 'Microservices']
};

export default function ResumePage() {
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisComplete, setAnalysisComplete] = useState(false);
    const [overallScore, setOverallScore] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadedFile(file);
            analyzeResume();
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) {
            setUploadedFile(file);
            analyzeResume();
        }
    };

    const analyzeResume = () => {
        setIsAnalyzing(true);
        // Simulate analysis
        setTimeout(() => {
            setIsAnalyzing(false);
            setAnalysisComplete(true);
            setOverallScore(85);
        }, 2500);
    };

    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-green-400';
        if (score >= 70) return 'text-yellow-400';
        return 'text-red-400';
    };

    const getScoreBg = (score: number) => {
        if (score >= 90) return 'bg-green-500';
        if (score >= 70) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    return (
        <DashboardLayout title="Resume Review">
            <div className="max-w-6xl mx-auto">
                {!analysisComplete ? (
                    <div className="space-y-6">
                        {/* Upload Section */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-white mb-2">AI Resume Review</h1>
                            <p className="text-gray-400">Get instant feedback and suggestions to improve your resume</p>
                        </div>

                        <div
                            onDrop={handleDrop}
                            onDragOver={(e) => e.preventDefault()}
                            className={`p-12 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${isAnalyzing
                                    ? 'border-violet-500/50 bg-violet-500/10'
                                    : 'border-white/10 hover:border-violet-500/50 hover:bg-violet-500/5'
                                }`}
                            onClick={() => !isAnalyzing && fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileUpload}
                                className="hidden"
                            />

                            {isAnalyzing ? (
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-violet-500/20 flex items-center justify-center">
                                        <RefreshCw className="w-8 h-8 text-violet-400 animate-spin" />
                                    </div>
                                    <p className="text-lg text-white font-medium mb-2">Analyzing your resume...</p>
                                    <p className="text-gray-500">This usually takes a few seconds</p>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[hsl(217,33%,17%)] flex items-center justify-center">
                                        <Upload className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <p className="text-lg text-white font-medium mb-2">
                                        Drag & drop your resume here
                                    </p>
                                    <p className="text-gray-500 mb-4">or click to browse</p>
                                    <p className="text-sm text-gray-600">Supports PDF, DOC, DOCX (Max 5MB)</p>
                                </div>
                            )}
                        </div>

                        {/* Features */}
                        <div className="grid md:grid-cols-3 gap-4 mt-8">
                            <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center mb-3">
                                    <Sparkles className="w-5 h-5 text-violet-400" />
                                </div>
                                <h3 className="font-semibold text-white mb-1">AI-Powered Analysis</h3>
                                <p className="text-sm text-gray-500">Get detailed feedback on every section of your resume</p>
                            </div>
                            <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-3">
                                    <Target className="w-5 h-5 text-cyan-400" />
                                </div>
                                <h3 className="font-semibold text-white mb-1">Keyword Optimization</h3>
                                <p className="text-sm text-gray-500">Identify missing keywords for your target roles</p>
                            </div>
                            <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center mb-3">
                                    <Award className="w-5 h-5 text-green-400" />
                                </div>
                                <h3 className="font-semibold text-white mb-1">ATS Compatibility</h3>
                                <p className="text-sm text-gray-500">Ensure your resume passes applicant tracking systems</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Results Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-xl bg-[hsl(217,33%,17%)] flex items-center justify-center">
                                    <FileText className="w-7 h-7 text-violet-400" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">{uploadedFile?.name || 'Resume_2024.pdf'}</h2>
                                    <p className="text-gray-500">Analyzed just now</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => {
                                        setAnalysisComplete(false);
                                        setUploadedFile(null);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-gray-300 hover:text-white transition-colors"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Re-analyze
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                                    <Download className="w-4 h-4" />
                                    Download Report
                                </button>
                            </div>
                        </div>

                        {/* Score Overview */}
                        <div className="grid md:grid-cols-4 gap-4">
                            <div className="md:col-span-1 p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20 text-center">
                                <div className="text-5xl font-bold text-white mb-2">{overallScore}</div>
                                <div className="text-gray-400 text-sm mb-4">Overall Score</div>
                                <div className="flex justify-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Sparkles
                                            key={star}
                                            className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-600'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="md:col-span-3 p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="font-semibold text-white mb-4">Quick Summary</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">12</div>
                                            <div className="text-sm text-gray-500">Strengths</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                                            <AlertTriangle className="w-5 h-5 text-yellow-400" />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">8</div>
                                            <div className="text-sm text-gray-500">Improvements</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                                            <AlertCircle className="w-5 h-5 text-red-400" />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">2</div>
                                            <div className="text-sm text-gray-500">Critical Issues</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Section Analysis */}
                        <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <h3 className="text-lg font-semibold text-white mb-6">Section-by-Section Analysis</h3>
                            <div className="space-y-4">
                                {sampleAnalysis.map((section) => (
                                    <div key={section.name} className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                <span className="font-medium text-white">{section.name}</span>
                                                {section.score >= 90 && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                                                {section.score < 70 && <AlertCircle className="w-4 h-4 text-red-400" />}
                                            </div>
                                            <span className={`font-bold ${getScoreColor(section.score)}`}>{section.score}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-4">
                                            <div
                                                className={`h-full ${getScoreBg(section.score)} rounded-full transition-all`}
                                                style={{ width: `${section.score}%` }}
                                            />
                                        </div>

                                        {section.feedback.length > 0 && (
                                            <div className="mb-3">
                                                <div className="text-xs text-green-400 font-medium mb-2 flex items-center gap-1">
                                                    <CheckCircle2 className="w-3 h-3" /> What&apos;s Good
                                                </div>
                                                <ul className="text-sm text-gray-400 space-y-1">
                                                    {section.feedback.map((item, i) => (
                                                        <li key={i}>• {item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {section.suggestions.length > 0 && (
                                            <div>
                                                <div className="text-xs text-yellow-400 font-medium mb-2 flex items-center gap-1">
                                                    <Lightbulb className="w-3 h-3" /> Suggestions
                                                </div>
                                                <ul className="text-sm text-gray-400 space-y-1">
                                                    {section.suggestions.map((item, i) => (
                                                        <li key={i}>• {item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Keywords */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                                    Keywords Found
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {keywords.present.map((keyword) => (
                                        <span
                                            key={keyword}
                                            className="px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-sm"
                                        >
                                            {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5 text-yellow-400" />
                                    Recommended Keywords
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {keywords.missing.map((keyword) => (
                                        <span
                                            key={keyword}
                                            className="px-3 py-1.5 rounded-lg bg-yellow-500/10 text-yellow-400 text-sm"
                                        >
                                            + {keyword}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ATS Tip */}
                        <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                                    <Info className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-2">ATS Compatibility Score: 92%</h4>
                                    <p className="text-gray-400">
                                        Your resume is well-optimized for Applicant Tracking Systems. It uses standard section headers,
                                        has a clean format, and includes relevant keywords. Consider using a simpler file name without
                                        special characters for best results.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
