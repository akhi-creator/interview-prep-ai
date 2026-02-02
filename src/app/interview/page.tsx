'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { DashboardLayout } from '@/components/DashboardLayout';
import { sampleQuestions } from '@/data/questions';
import {
    Mic,
    MicOff,
    Video,
    VideoOff,
    Play,
    Pause,
    SkipForward,
    MessageSquare,
    Clock,
    ChevronRight,
    Sparkles,
    ThumbsUp,
    ThumbsDown,
    RotateCcw,
    X,
    CheckCircle2,
    AlertCircle,
    Send,
    Volume2
} from 'lucide-react';
import Link from 'next/link';

interface ChatMessage {
    id: number;
    role: 'ai' | 'user';
    content: string;
    timestamp: Date;
}

const aiResponses = [
    "That's a good start! Can you elaborate on the specific metrics you used to measure success?",
    "Interesting approach. How did you handle any pushback from stakeholders?",
    "Good answer. Now, can you tell me about a time when you had to work with a difficult team member?",
    "I see. What would you do differently if you faced the same situation again?",
    "Excellent example. Let's move on to a technical question now."
];

export default function InterviewPage() {
    const searchParams = useSearchParams();
    const questionId = searchParams.get('question');
    const companyId = searchParams.get('company');

    const [interviewStarted, setInterviewStarted] = useState(false);
    const [interviewEnded, setInterviewEnded] = useState(false);
    const [isMicOn, setIsMicOn] = useState(true);
    const [isVideoOn, setIsVideoOn] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isAiSpeaking, setIsAiSpeaking] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const selectedQuestion = questionId
        ? sampleQuestions.find(q => q.id === questionId)
        : sampleQuestions[currentQuestionIndex];

    const questions = companyId
        ? sampleQuestions.filter(q => q.company?.toLowerCase() === companyId)
        : sampleQuestions.slice(0, 5);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (interviewStarted && !isPaused && !interviewEnded) {
            timer = setInterval(() => {
                setTimeElapsed(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [interviewStarted, isPaused, interviewEnded]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const startInterview = () => {
        setInterviewStarted(true);
        // AI asks first question
        setTimeout(() => {
            setMessages([{
                id: 1,
                role: 'ai',
                content: `Welcome to your mock interview! Let's begin. ${selectedQuestion?.title}`,
                timestamp: new Date()
            }]);
            setIsAiSpeaking(false);
        }, 1000);
        setIsAiSpeaking(true);
    };

    const handleSendMessage = () => {
        if (!userInput.trim()) return;

        // Add user message
        const userMessage: ChatMessage = {
            id: messages.length + 1,
            role: 'user',
            content: userInput,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setUserInput('');

        // AI responds after a short delay
        setIsAiSpeaking(true);
        setTimeout(() => {
            const aiResponse: ChatMessage = {
                id: messages.length + 2,
                role: 'ai',
                content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsAiSpeaking(false);
        }, 2000);
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setIsAiSpeaking(true);
            setTimeout(() => {
                const nextQ = questions[currentQuestionIndex + 1];
                setMessages(prev => [...prev, {
                    id: prev.length + 1,
                    role: 'ai',
                    content: `Good job! Let's move to the next question: ${nextQ.title}`,
                    timestamp: new Date()
                }]);
                setIsAiSpeaking(false);
            }, 1000);
        } else {
            endInterview();
        }
    };

    const endInterview = () => {
        setInterviewEnded(true);
        setShowFeedback(true);
    };

    if (!interviewStarted) {
        return (
            <DashboardLayout title="AI Mock Interview">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Pre-Interview Card */}
                    <div className="p-8 rounded-3xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20 mb-8">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-4">Ready for Your Mock Interview?</h1>
                        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                            Practice with our AI interviewer. Get real-time feedback on your answers,
                            communication skills, and confidence level.
                        </p>

                        {selectedQuestion && (
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,14%)] text-left mb-8">
                                <div className="text-sm text-gray-500 mb-2">First Question</div>
                                <div className="font-semibold text-white">{selectedQuestion.title}</div>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span className="capitalize">{selectedQuestion.category}</span>
                                    <span>•</span>
                                    <span className="capitalize">{selectedQuestion.difficulty}</span>
                                    <span>•</span>
                                    <span>{selectedQuestion.expectedDuration} min expected</span>
                                </div>
                            </div>
                        )}

                        {/* Pre-check */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,14%)]">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${isMicOn ? 'bg-green-400' : 'bg-red-400'}`} />
                                    <span className="text-white">Microphone</span>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,14%)]">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${isVideoOn ? 'bg-green-400' : 'bg-red-400'}`} />
                                    <span className="text-white">Camera</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={startInterview}
                            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-lg font-semibold rounded-2xl hover:opacity-90 transition-opacity"
                        >
                            <Play className="w-6 h-6" />
                            Start Interview
                        </button>
                    </div>

                    {/* Tips */}
                    <div className="grid md:grid-cols-3 gap-4 text-left">
                        <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center mb-3">
                                <MessageSquare className="w-5 h-5 text-violet-400" />
                            </div>
                            <h3 className="font-semibold text-white mb-1">Speak Clearly</h3>
                            <p className="text-sm text-gray-500">Use the STAR method for behavioral questions</p>
                        </div>
                        <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-3">
                                <Clock className="w-5 h-5 text-cyan-400" />
                            </div>
                            <h3 className="font-semibold text-white mb-1">Take Your Time</h3>
                            <p className="text-sm text-gray-500">It&apos;s okay to pause and think before answering</p>
                        </div>
                        <div className="p-5 rounded-xl bg-[hsl(217,33%,14%)] border border-white/5">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center mb-3">
                                <Video className="w-5 h-5 text-orange-400" />
                            </div>
                            <h3 className="font-semibold text-white mb-1">Body Language</h3>
                            <p className="text-sm text-gray-500">Maintain eye contact with the camera</p>
                        </div>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <div className="h-screen bg-[hsl(222,47%,11%)] flex flex-col">
            {/* Top Bar */}
            <div className="flex-shrink-0 px-6 py-4 bg-[hsl(217,33%,14%)] border-b border-white/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="text-gray-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </Link>
                        <div>
                            <h2 className="font-semibold text-white">AI Mock Interview</h2>
                            <p className="text-sm text-gray-500">
                                Question {currentQuestionIndex + 1} of {questions.length}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Timer */}
                        <div className="flex items-center gap-2 px-4 py-2 bg-[hsl(217,33%,17%)] rounded-xl">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-white font-mono">{formatTime(timeElapsed)}</span>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsMicOn(!isMicOn)}
                                className={`p-3 rounded-xl transition-colors ${isMicOn ? 'bg-violet-500/20 text-violet-400' : 'bg-red-500/20 text-red-400'
                                    }`}
                            >
                                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                            </button>
                            <button
                                onClick={() => setIsVideoOn(!isVideoOn)}
                                className={`p-3 rounded-xl transition-colors ${isVideoOn ? 'bg-violet-500/20 text-violet-400' : 'bg-red-500/20 text-red-400'
                                    }`}
                            >
                                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                            </button>
                            <button
                                onClick={() => setIsPaused(!isPaused)}
                                className="p-3 rounded-xl bg-[hsl(217,33%,17%)] text-gray-400 hover:text-white transition-colors"
                            >
                                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                            </button>
                        </div>

                        <button
                            onClick={endInterview}
                            className="px-4 py-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors"
                        >
                            End Interview
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Video Area */}
                <div className="flex-1 p-6">
                    <div className="h-full rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 relative overflow-hidden">
                        {/* AI Avatar */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative">
                                <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center ${isAiSpeaking ? 'animate-pulse' : ''}`}>
                                    <Sparkles className="w-16 h-16 text-white" />
                                </div>
                                {isAiSpeaking && (
                                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1">
                                        <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* User Video (PIP) */}
                        <div className="absolute bottom-4 right-4 w-48 h-36 rounded-xl bg-gray-900 border border-white/10 overflow-hidden">
                            {isVideoOn ? (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                                    <span className="text-4xl">👤</span>
                                </div>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-800">
                                    <VideoOff className="w-8 h-8 text-gray-500" />
                                </div>
                            )}
                            {!isMicOn && (
                                <div className="absolute bottom-2 right-2">
                                    <MicOff className="w-4 h-4 text-red-400" />
                                </div>
                            )}
                        </div>

                        {/* Current Question */}
                        <div className="absolute top-4 left-4 right-4">
                            <div className="p-4 rounded-xl bg-black/40 backdrop-blur-sm">
                                <span className="text-xs text-violet-400 font-medium mb-1 block">Current Question</span>
                                <p className="text-white font-medium">{selectedQuestion?.title}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Panel */}
                <div className="w-96 border-l border-white/5 flex flex-col bg-[hsl(217,33%,14%)]">
                    <div className="p-4 border-b border-white/5">
                        <h3 className="font-semibold text-white">Interview Chat</h3>
                        <p className="text-xs text-gray-500">Type or speak your responses</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user'
                                            ? 'bg-violet-500 text-white rounded-br-md'
                                            : 'bg-[hsl(217,33%,20%)] text-gray-200 rounded-bl-md'
                                        }`}
                                >
                                    <p className="text-sm">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        {isAiSpeaking && (
                            <div className="flex justify-start">
                                <div className="bg-[hsl(217,33%,20%)] text-gray-200 p-3 rounded-2xl rounded-bl-md">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t border-white/5">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="Type your answer..."
                                className="flex-1 px-4 py-3 bg-[hsl(217,33%,17%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                            />
                            <button
                                onClick={handleSendMessage}
                                className="p-3 bg-violet-500 text-white rounded-xl hover:bg-violet-600 transition-colors"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                            <button
                                onClick={nextQuestion}
                                className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1"
                            >
                                <SkipForward className="w-4 h-4" />
                                Skip Question
                            </button>
                            <div className="flex items-center gap-2">
                                <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white">
                                    <Volume2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feedback Modal */}
            {showFeedback && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-[hsl(217,33%,14%)] rounded-3xl p-8 max-w-2xl w-full border border-white/10 max-h-[90vh] overflow-y-auto">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Interview Complete!</h2>
                            <p className="text-gray-400">Great job! Here&apos;s your performance summary.</p>
                        </div>

                        {/* Score */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)] text-center">
                                <div className="text-3xl font-bold text-white mb-1">85</div>
                                <div className="text-sm text-gray-500">Overall Score</div>
                            </div>
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)] text-center">
                                <div className="text-3xl font-bold text-white mb-1">{formatTime(timeElapsed)}</div>
                                <div className="text-sm text-gray-500">Duration</div>
                            </div>
                            <div className="p-4 rounded-xl bg-[hsl(217,33%,17%)] text-center">
                                <div className="text-3xl font-bold text-white mb-1">{currentQuestionIndex + 1}</div>
                                <div className="text-sm text-gray-500">Questions</div>
                            </div>
                        </div>

                        {/* Feedback Categories */}
                        <div className="space-y-4 mb-8">
                            <h3 className="font-semibold text-white">Performance Breakdown</h3>
                            {[
                                { name: 'Communication', score: 88, feedback: 'Clear and structured responses' },
                                { name: 'Technical Knowledge', score: 82, feedback: 'Good understanding, add more specifics' },
                                { name: 'Problem Solving', score: 85, feedback: 'Logical approach demonstrated' },
                                { name: 'Confidence', score: 78, feedback: 'Could be more assertive' }
                            ].map((cat) => (
                                <div key={cat.name} className="p-4 rounded-xl bg-[hsl(217,33%,17%)]">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-white">{cat.name}</span>
                                        <span className={`font-bold ${cat.score >= 85 ? 'text-green-400' : cat.score >= 70 ? 'text-yellow-400' : 'text-red-400'}`}>
                                            {cat.score}%
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
                                        <div
                                            className={`h-full rounded-full ${cat.score >= 85 ? 'bg-green-500' : cat.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                            style={{ width: `${cat.score}%` }}
                                        />
                                    </div>
                                    <p className="text-sm text-gray-400">{cat.feedback}</p>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4">
                            <Link
                                href="/dashboard"
                                className="flex-1 py-3 text-center bg-[hsl(217,33%,17%)] text-white font-semibold rounded-xl hover:bg-[hsl(217,33%,20%)] transition-colors"
                            >
                                Back to Dashboard
                            </Link>
                            <button
                                onClick={() => {
                                    setShowFeedback(false);
                                    setInterviewStarted(false);
                                    setInterviewEnded(false);
                                    setTimeElapsed(0);
                                    setMessages([]);
                                    setCurrentQuestionIndex(0);
                                }}
                                className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                            >
                                <RotateCcw className="w-4 h-4" />
                                Practice Again
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
