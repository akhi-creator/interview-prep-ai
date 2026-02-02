export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    targetRole: string;
    experienceLevel: 'junior' | 'mid' | 'senior' | 'lead';
    targetCompanies: string[];
    skills: string[];
    interviewsCompleted: number;
    averageScore: number;
    streak: number;
    joinedAt: Date;
}

export interface Question {
    id: string;
    title: string;
    description: string;
    category: QuestionCategory;
    difficulty: 'easy' | 'medium' | 'hard';
    company?: string;
    role: string;
    tags: string[];
    expectedDuration: number; // in minutes
    sampleAnswer?: string;
    tips: string[];
    followUpQuestions?: string[];
}

export type QuestionCategory =
    | 'behavioral'
    | 'technical'
    | 'system-design'
    | 'coding'
    | 'case-study'
    | 'product'
    | 'leadership';

export interface Interview {
    id: string;
    userId: string;
    type: InterviewType;
    status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
    questions: Question[];
    answers: Answer[];
    score?: number;
    feedback?: InterviewFeedback;
    duration: number; // in minutes
    scheduledAt?: Date;
    startedAt?: Date;
    completedAt?: Date;
    company?: string;
    role: string;
}

export type InterviewType =
    | 'mock-ai'
    | 'mock-peer'
    | 'practice'
    | 'real-prep';

export interface Answer {
    id: string;
    questionId: string;
    text: string;
    audioUrl?: string;
    videoUrl?: string;
    duration: number; // in seconds
    submittedAt: Date;
    feedback?: AnswerFeedback;
}

export interface AnswerFeedback {
    score: number; // 0-100
    strengths: string[];
    improvements: string[];
    sentiment: 'positive' | 'neutral' | 'negative';
    clarity: number; // 0-100
    relevance: number; // 0-100
    confidence: number; // 0-100
    technicalAccuracy?: number; // 0-100 for technical questions
    suggestions: string[];
}

export interface InterviewFeedback {
    overallScore: number;
    summary: string;
    strengths: string[];
    areasForImprovement: string[];
    recommendations: string[];
    bodyLanguageNotes?: string[];
    communicationScore: number;
    technicalScore?: number;
    problemSolvingScore?: number;
}

export interface LearningPath {
    id: string;
    name: string;
    description: string;
    targetRole: string;
    duration: number; // in days
    modules: LearningModule[];
    progress: number; // 0-100
}

export interface LearningModule {
    id: string;
    title: string;
    description: string;
    type: 'video' | 'article' | 'quiz' | 'practice';
    duration: number; // in minutes
    completed: boolean;
    resources: Resource[];
}

export interface Resource {
    id: string;
    title: string;
    type: 'article' | 'video' | 'pdf' | 'link';
    url: string;
    duration?: number;
    author?: string;
}

export interface PerformanceStats {
    totalInterviews: number;
    averageScore: number;
    questionsAttempted: number;
    hoursSpent: number;
    currentStreak: number;
    longestStreak: number;
    categoryScores: Record<QuestionCategory, number>;
    weeklyProgress: WeeklyProgress[];
    recentInterviews: Interview[];
}

export interface WeeklyProgress {
    week: string;
    interviews: number;
    score: number;
    hoursSpent: number;
}

export interface Company {
    id: string;
    name: string;
    logo: string;
    description: string;
    interviewProcess: string[];
    commonQuestions: Question[];
    difficultyRating: number; // 1-5
    averageSalary: string;
    culture: string[];
}

export interface PeerSession {
    id: string;
    hostId: string;
    participantId?: string;
    scheduledAt: Date;
    duration: number;
    status: 'open' | 'matched' | 'in-progress' | 'completed' | 'cancelled';
    role: string;
    focus: QuestionCategory[];
}

export interface Notification {
    id: string;
    userId: string;
    type: 'reminder' | 'achievement' | 'feedback' | 'peer-request' | 'system';
    title: string;
    message: string;
    read: boolean;
    createdAt: Date;
    actionUrl?: string;
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt?: Date;
    progress: number;
    target: number;
}
