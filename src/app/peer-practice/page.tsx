'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import {
    Users,
    Search,
    Calendar,
    Clock,
    Star,
    MessageSquare,
    Video,
    ChevronRight,
    Filter,
    Globe,
    Award,
    User
} from 'lucide-react';

interface PeerUser {
    id: number;
    name: string;
    avatar: string;
    targetRole: string;
    experience: string;
    rating: number;
    interviews: number;
    timezone: string;
    skills: string[];
    available: boolean;
    nextSlot?: string;
}

const peers: PeerUser[] = [
    {
        id: 1,
        name: 'Sarah Chen',
        avatar: 'SC',
        targetRole: 'Senior Software Engineer',
        experience: '5 years',
        rating: 4.9,
        interviews: 45,
        timezone: 'PST',
        skills: ['System Design', 'Coding', 'Behavioral'],
        available: true,
        nextSlot: 'Today, 3:00 PM'
    },
    {
        id: 2,
        name: 'James Wilson',
        avatar: 'JW',
        targetRole: 'Product Manager',
        experience: '3 years',
        rating: 4.7,
        interviews: 32,
        timezone: 'EST',
        skills: ['Product', 'Behavioral', 'Case Study'],
        available: true,
        nextSlot: 'Tomorrow, 10:00 AM'
    },
    {
        id: 3,
        name: 'Priya Patel',
        avatar: 'PP',
        targetRole: 'Full Stack Engineer',
        experience: '4 years',
        rating: 4.8,
        interviews: 28,
        timezone: 'IST',
        skills: ['Coding', 'Technical', 'System Design'],
        available: false
    },
    {
        id: 4,
        name: 'Michael Kim',
        avatar: 'MK',
        targetRole: 'ML Engineer',
        experience: '6 years',
        rating: 4.9,
        interviews: 52,
        timezone: 'PST',
        skills: ['ML', 'Coding', 'Technical'],
        available: true,
        nextSlot: 'Today, 5:00 PM'
    },
    {
        id: 5,
        name: 'Emma Davis',
        avatar: 'ED',
        targetRole: 'Engineering Manager',
        experience: '8 years',
        rating: 5.0,
        interviews: 78,
        timezone: 'GMT',
        skills: ['Leadership', 'Behavioral', 'System Design'],
        available: true,
        nextSlot: 'Feb 5, 2:00 PM'
    }
];

const upcomingSessions = [
    { id: 1, peer: 'Sarah Chen', type: 'System Design', date: 'Today, 3:00 PM', duration: 45 },
    { id: 2, peer: 'James Wilson', type: 'Behavioral', date: 'Tomorrow, 10:00 AM', duration: 30 }
];

export default function PeerPracticePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSkill, setSelectedSkill] = useState('all');
    const [selectedPeer, setSelectedPeer] = useState<PeerUser | null>(null);

    const skills = ['all', 'Coding', 'System Design', 'Behavioral', 'Product', 'Leadership'];

    const filteredPeers = peers.filter(peer => {
        const matchesSearch = peer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            peer.targetRole.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSkill = selectedSkill === 'all' || peer.skills.includes(selectedSkill);
        return matchesSearch && matchesSkill;
    });

    return (
        <DashboardLayout title="Peer Practice">
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-white mb-1">Find a Practice Partner</h1>
                            <p className="text-gray-400">Connect with other candidates for mock interviews</p>
                        </div>
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                            <Video className="w-4 h-4" />
                            Host a Session
                        </button>
                    </div>

                    {/* Search and Filter */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name or role..."
                                className="w-full pl-12 pr-4 py-3 bg-[hsl(217,33%,14%)] border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-violet-500/50 transition-colors"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {skills.map((skill) => (
                                <button
                                    key={skill}
                                    onClick={() => setSelectedSkill(skill)}
                                    className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${selectedSkill === skill
                                            ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                                            : 'bg-[hsl(217,33%,14%)] text-gray-400 border border-white/5 hover:text-white'
                                        }`}
                                >
                                    {skill === 'all' ? 'All Skills' : skill}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Peers List */}
                    <div className="space-y-4">
                        {filteredPeers.map((peer) => (
                            <div
                                key={peer.id}
                                onClick={() => setSelectedPeer(peer)}
                                className={`p-5 rounded-2xl border cursor-pointer transition-all ${selectedPeer?.id === peer.id
                                        ? 'bg-violet-500/10 border-violet-500/50'
                                        : 'bg-[hsl(217,33%,14%)] border-white/5 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                                        {peer.avatar}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-semibold text-white">{peer.name}</h3>
                                                {peer.available && (
                                                    <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full">
                                                        Available
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-1 text-yellow-400">
                                                <Star className="w-4 h-4 fill-current" />
                                                <span className="text-sm font-medium">{peer.rating}</span>
                                            </div>
                                        </div>

                                        <p className="text-sm text-gray-400 mb-2">{peer.targetRole} • {peer.experience}</p>

                                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                            <div className="flex items-center gap-1">
                                                <MessageSquare className="w-4 h-4" />
                                                {peer.interviews} sessions
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Globe className="w-4 h-4" />
                                                {peer.timezone}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {peer.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="px-2 py-1 text-xs bg-[hsl(217,33%,20%)] text-gray-300 rounded"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="text-right flex-shrink-0">
                                        {peer.nextSlot && (
                                            <div className="text-sm text-gray-400 mb-2">
                                                Next: {peer.nextSlot}
                                            </div>
                                        )}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // Schedule action
                                            }}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${peer.available
                                                    ? 'bg-violet-500/20 text-violet-400 hover:bg-violet-500/30'
                                                    : 'bg-white/5 text-gray-500 cursor-not-allowed'
                                                }`}
                                            disabled={!peer.available}
                                        >
                                            {peer.available ? 'Schedule' : 'Unavailable'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Your Sessions */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4">Upcoming Sessions</h3>

                        {upcomingSessions.length > 0 ? (
                            <div className="space-y-3">
                                {upcomingSessions.map((session) => (
                                    <div
                                        key={session.id}
                                        className="p-4 rounded-xl bg-[hsl(217,33%,17%)]"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-medium text-white">{session.peer}</span>
                                            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">
                                                {session.type}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" />
                                                {session.date}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {session.duration} min
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                <p className="text-gray-500">No upcoming sessions</p>
                            </div>
                        )}
                    </div>

                    {/* Your Stats */}
                    <div className="p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4">Your Peer Stats</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Sessions Completed</span>
                                <span className="text-white font-semibold">12</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Your Rating</span>
                                <div className="flex items-center gap-1 text-yellow-400">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-semibold">4.8</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Feedback Given</span>
                                <span className="text-white font-semibold">24</span>
                            </div>
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5 text-violet-400" />
                            Peer Practice Tips
                        </h3>
                        <ul className="space-y-3 text-sm text-gray-300">
                            <li className="flex items-start gap-2">
                                <span className="text-violet-400">•</span>
                                Take turns being interviewer and interviewee
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-violet-400">•</span>
                                Give constructive, specific feedback
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-violet-400">•</span>
                                Practice with people targeting similar roles
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-violet-400">•</span>
                                Schedule regular sessions to build momentum
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
