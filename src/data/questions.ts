import { Question, Company } from '@/types';

export const sampleQuestions: Question[] = [
    // Behavioral Questions
    {
        id: 'beh-1',
        title: 'Tell me about yourself',
        description: 'A common opening question to understand your background and career journey.',
        category: 'behavioral',
        difficulty: 'easy',
        role: 'All Roles',
        tags: ['introduction', 'background', 'career'],
        expectedDuration: 3,
        tips: [
            'Structure your answer: Present → Past → Future',
            'Keep it professional and relevant to the role',
            'Highlight key achievements and skills',
            'End with why you are excited about this opportunity'
        ],
        sampleAnswer: 'I\'m a software engineer with 5 years of experience specializing in full-stack development. I started my career at a startup where I built their core product from scratch, handling everything from database design to frontend implementation. Currently, I work at [Company] where I lead a team of 4 engineers building scalable microservices. I\'m excited about this opportunity because it aligns with my passion for building products that impact millions of users.',
        followUpQuestions: [
            'What draws you specifically to our company?',
            'What is your biggest career achievement so far?'
        ]
    },
    {
        id: 'beh-2',
        title: 'Describe a challenging project you worked on',
        description: 'Assesses your problem-solving abilities and how you handle difficulties.',
        category: 'behavioral',
        difficulty: 'medium',
        role: 'All Roles',
        tags: ['problem-solving', 'challenges', 'projects'],
        expectedDuration: 5,
        tips: [
            'Use the STAR method (Situation, Task, Action, Result)',
            'Be specific about your role and contributions',
            'Quantify the impact where possible',
            'Discuss what you learned from the experience'
        ],
        followUpQuestions: [
            'What would you do differently if you had to redo this project?',
            'How did you handle disagreements within the team?'
        ]
    },
    {
        id: 'beh-3',
        title: 'Tell me about a time you failed',
        description: 'Tests your ability to reflect, learn, and grow from setbacks.',
        category: 'behavioral',
        difficulty: 'hard',
        role: 'All Roles',
        tags: ['failure', 'learning', 'growth'],
        expectedDuration: 4,
        tips: [
            'Choose a genuine failure, not a disguised success',
            'Take responsibility without blaming others',
            'Focus on what you learned and how you improved',
            'Show how this experience made you better'
        ],
        followUpQuestions: [
            'How did this experience change your approach to similar situations?',
            'What systems did you put in place to prevent similar failures?'
        ]
    },
    {
        id: 'beh-4',
        title: 'How do you handle conflict with a coworker?',
        description: 'Evaluates your interpersonal skills and conflict resolution abilities.',
        category: 'behavioral',
        difficulty: 'medium',
        role: 'All Roles',
        tags: ['conflict', 'teamwork', 'communication'],
        expectedDuration: 4,
        tips: [
            'Provide a specific example',
            'Show empathy and active listening',
            'Focus on finding a solution, not winning',
            'Highlight the positive outcome'
        ],
        followUpQuestions: [
            'What if the conflict couldn\'t be resolved?',
            'How do you prevent conflicts from escalating?'
        ]
    },
    {
        id: 'beh-5',
        title: 'Describe your leadership style',
        description: 'Understand how you motivate and guide teams.',
        category: 'leadership',
        difficulty: 'medium',
        role: 'Engineering Manager',
        tags: ['leadership', 'management', 'team'],
        expectedDuration: 4,
        tips: [
            'Be authentic about your style',
            'Provide concrete examples',
            'Show adaptability to different situations',
            'Discuss how you develop team members'
        ],
        followUpQuestions: [
            'How do you handle underperforming team members?',
            'How do you make difficult decisions?'
        ]
    },
    // Technical Questions
    {
        id: 'tech-1',
        title: 'Explain the difference between REST and GraphQL',
        description: 'Tests understanding of API design paradigms.',
        category: 'technical',
        difficulty: 'medium',
        role: 'Software Engineer',
        tags: ['api', 'rest', 'graphql', 'backend'],
        expectedDuration: 5,
        tips: [
            'Compare data fetching approaches',
            'Discuss over-fetching and under-fetching',
            'Mention use cases for each',
            'Consider caching and complexity trade-offs'
        ],
        sampleAnswer: 'REST is an architectural style using standard HTTP methods with multiple endpoints for different resources. GraphQL is a query language that uses a single endpoint where clients specify exactly what data they need. REST is simpler and has better caching, while GraphQL reduces over-fetching and allows flexible queries. Use REST for simple CRUD operations with predictable data needs, and GraphQL for complex data requirements with multiple related entities.',
        followUpQuestions: [
            'When would you choose one over the other?',
            'How do you handle authentication in each?'
        ]
    },
    {
        id: 'tech-2',
        title: 'What is the difference between SQL and NoSQL databases?',
        description: 'Assesses understanding of database paradigms and their trade-offs.',
        category: 'technical',
        difficulty: 'easy',
        role: 'Software Engineer',
        tags: ['database', 'sql', 'nosql', 'architecture'],
        expectedDuration: 4,
        tips: [
            'Discuss data structure differences',
            'Compare scalability approaches',
            'Mention ACID vs BASE',
            'Provide use case examples'
        ],
        followUpQuestions: [
            'Give an example of when you chose one over the other',
            'How do you handle data migrations in each?'
        ]
    },
    {
        id: 'tech-3',
        title: 'Explain how React\'s Virtual DOM works',
        description: 'Tests understanding of React\'s core rendering mechanism.',
        category: 'technical',
        difficulty: 'medium',
        role: 'Frontend Engineer',
        company: 'Meta',
        tags: ['react', 'frontend', 'performance', 'dom'],
        expectedDuration: 5,
        tips: [
            'Explain the problem it solves',
            'Describe the diffing algorithm',
            'Discuss reconciliation process',
            'Mention performance benefits'
        ],
        followUpQuestions: [
            'What is React Fiber?',
            'How do you optimize React performance?'
        ]
    },
    // System Design Questions
    {
        id: 'sys-1',
        title: 'Design a URL shortening service like bit.ly',
        description: 'Classic system design question testing scalability and distributed systems knowledge.',
        category: 'system-design',
        difficulty: 'hard',
        role: 'Senior Software Engineer',
        tags: ['system-design', 'scalability', 'distributed-systems'],
        expectedDuration: 45,
        tips: [
            'Clarify requirements and constraints first',
            'Estimate scale (QPS, storage)',
            'Design the API',
            'Choose appropriate data stores',
            'Consider caching strategies',
            'Address fault tolerance and scaling'
        ],
        followUpQuestions: [
            'How would you handle analytics?',
            'How would you prevent abuse?'
        ]
    },
    {
        id: 'sys-2',
        title: 'Design a real-time chat application',
        description: 'Tests understanding of real-time systems, WebSockets, and message delivery.',
        category: 'system-design',
        difficulty: 'hard',
        role: 'Senior Software Engineer',
        tags: ['system-design', 'real-time', 'websockets', 'messaging'],
        expectedDuration: 45,
        tips: [
            'Discuss WebSocket vs polling',
            'Design message delivery guarantees',
            'Consider offline message handling',
            'Address read receipts and typing indicators',
            'Plan for horizontal scaling'
        ],
        followUpQuestions: [
            'How would you implement message search?',
            'How would you handle group chats with thousands of users?'
        ]
    },
    {
        id: 'sys-3',
        title: 'Design Twitter\'s news feed',
        description: 'Tests understanding of fan-out strategies and timeline generation.',
        category: 'system-design',
        difficulty: 'hard',
        role: 'Senior Software Engineer',
        company: 'Twitter',
        tags: ['system-design', 'feed', 'caching', 'fan-out'],
        expectedDuration: 45,
        tips: [
            'Discuss push vs pull models',
            'Address celebrity user problem',
            'Design the ranking algorithm',
            'Consider caching strategies',
            'Handle timeline updates in real-time'
        ],
        followUpQuestions: [
            'How would you handle trending topics?',
            'How would you implement content moderation?'
        ]
    },
    // Coding Questions
    {
        id: 'code-1',
        title: 'Two Sum',
        description: 'Given an array of integers and a target, return indices of two numbers that add up to target.',
        category: 'coding',
        difficulty: 'easy',
        role: 'Software Engineer',
        tags: ['arrays', 'hash-map', 'algorithms'],
        expectedDuration: 15,
        tips: [
            'Consider using a hash map for O(n) solution',
            'Handle edge cases',
            'Ask about duplicate values',
            'Clarify if there\'s always a valid solution'
        ],
        followUpQuestions: [
            'What if the array is sorted?',
            'What if you need to find all pairs?'
        ]
    },
    {
        id: 'code-2',
        title: 'Reverse a Linked List',
        description: 'Reverse a singly linked list in-place.',
        category: 'coding',
        difficulty: 'easy',
        role: 'Software Engineer',
        tags: ['linked-list', 'pointers', 'algorithms'],
        expectedDuration: 15,
        tips: [
            'Use three pointers: prev, current, next',
            'Can also solve recursively',
            'Handle edge cases: empty list, single node',
            'Be careful with pointer updates'
        ],
        followUpQuestions: [
            'How would you reverse in groups of k?',
            'Can you solve it recursively?'
        ]
    },
    {
        id: 'code-3',
        title: 'LRU Cache',
        description: 'Design and implement a Least Recently Used (LRU) cache.',
        category: 'coding',
        difficulty: 'hard',
        role: 'Software Engineer',
        company: 'Google',
        tags: ['data-structures', 'design', 'hash-map', 'linked-list'],
        expectedDuration: 30,
        tips: [
            'Use HashMap + Doubly Linked List',
            'get and put should be O(1)',
            'Maintain head as most recently used',
            'Handle capacity correctly'
        ],
        followUpQuestions: [
            'How would you make it thread-safe?',
            'How would you implement an LFU cache?'
        ]
    },
    // Product Questions
    {
        id: 'prod-1',
        title: 'How would you improve Instagram Stories?',
        description: 'Tests product thinking and user empathy.',
        category: 'product',
        difficulty: 'medium',
        role: 'Product Manager',
        company: 'Meta',
        tags: ['product', 'user-experience', 'social-media'],
        expectedDuration: 30,
        tips: [
            'Start with understanding the user',
            'Identify pain points',
            'Propose solutions with trade-offs',
            'Consider metrics for success'
        ],
        followUpQuestions: [
            'How would you prioritize these features?',
            'How would you measure success?'
        ]
    },
    {
        id: 'prod-2',
        title: 'Design a product for reducing food waste',
        description: 'Open-ended product design question testing creativity and structure.',
        category: 'product',
        difficulty: 'hard',
        role: 'Product Manager',
        tags: ['product', 'design', 'sustainability'],
        expectedDuration: 30,
        tips: [
            'Define the target audience',
            'Research the problem space',
            'Consider different solutions',
            'Think about go-to-market strategy'
        ],
        followUpQuestions: [
            'How would you monetize this product?',
            'What are the biggest risks?'
        ]
    },
    // Case Study Questions  
    {
        id: 'case-1',
        title: 'Estimate the number of golf balls that fit in a school bus',
        description: 'Classic estimation question testing analytical thinking.',
        category: 'case-study',
        difficulty: 'medium',
        role: 'Consultant',
        tags: ['estimation', 'analytical', 'problem-solving'],
        expectedDuration: 10,
        tips: [
            'State your assumptions clearly',
            'Break down the problem',
            'Show your math',
            'Sanity check your answer'
        ],
        followUpQuestions: [
            'How confident are you in your estimate?',
            'What would change your answer?'
        ]
    }
];

export const companies: Company[] = [
    {
        id: 'google',
        name: 'Google',
        logo: '/companies/google.svg',
        description: 'Global technology leader known for search, cloud, and AI innovation.',
        interviewProcess: [
            'Phone Screen (45 min)',
            'Technical Phone Interview (45 min)',
            'Onsite: 4-5 rounds including coding, system design, and Googleyness'
        ],
        commonQuestions: sampleQuestions.filter(q => q.company === 'Google'),
        difficultyRating: 5,
        averageSalary: '$180,000 - $400,000',
        culture: ['Innovation', 'Transparency', 'Work-life balance', 'Free food']
    },
    {
        id: 'meta',
        name: 'Meta',
        logo: '/companies/meta.svg',
        description: 'Social media giant building the metaverse and connecting billions.',
        interviewProcess: [
            'Initial Screen (30 min)',
            'Technical Phone Interview (45 min)',
            'Onsite: Coding (2), System Design (1), Behavioral (1)'
        ],
        commonQuestions: sampleQuestions.filter(q => q.company === 'Meta'),
        difficultyRating: 5,
        averageSalary: '$175,000 - $380,000',
        culture: ['Move fast', 'Be bold', 'Focus on impact', 'Open culture']
    },
    {
        id: 'amazon',
        name: 'Amazon',
        logo: '/companies/amazon.svg',
        description: 'E-commerce and cloud computing giant with customer obsession.',
        interviewProcess: [
            'Online Assessment',
            'Phone Screen (45 min)',
            'Onsite: 4-5 rounds heavily focused on Leadership Principles'
        ],
        commonQuestions: [],
        difficultyRating: 4,
        averageSalary: '$160,000 - $350,000',
        culture: ['Leadership Principles', 'Customer obsession', 'Ownership', 'Frugality']
    },
    {
        id: 'microsoft',
        name: 'Microsoft',
        logo: '/companies/microsoft.svg',
        description: 'Technology corporation known for software, cloud, and enterprise solutions.',
        interviewProcess: [
            'Phone Screen (30 min)',
            'Technical Phone Interview (45 min)',
            'Onsite: 4-5 rounds including coding, design, and behavioral'
        ],
        commonQuestions: [],
        difficultyRating: 4,
        averageSalary: '$150,000 - $350,000',
        culture: ['Growth mindset', 'Diversity', 'Innovation', 'Work-life balance']
    },
    {
        id: 'apple',
        name: 'Apple',
        logo: '/companies/apple.svg',
        description: 'Consumer electronics and software company known for innovation and design.',
        interviewProcess: [
            'Recruiter Screen',
            'Technical Phone Interview',
            'Onsite: Multiple rounds with focus on technical depth and culture fit'
        ],
        commonQuestions: [],
        difficultyRating: 5,
        averageSalary: '$170,000 - $400,000',
        culture: ['Secrecy', 'Attention to detail', 'Innovation', 'Excellence']
    }
];

export const roleCategories = [
    { id: 'swe', name: 'Software Engineer', icon: '💻' },
    { id: 'fe', name: 'Frontend Engineer', icon: '🎨' },
    { id: 'be', name: 'Backend Engineer', icon: '⚙️' },
    { id: 'fs', name: 'Full Stack Engineer', icon: '🔧' },
    { id: 'ml', name: 'Machine Learning Engineer', icon: '🤖' },
    { id: 'data', name: 'Data Scientist', icon: '📊' },
    { id: 'devops', name: 'DevOps Engineer', icon: '🚀' },
    { id: 'pm', name: 'Product Manager', icon: '📋' },
    { id: 'em', name: 'Engineering Manager', icon: '👥' },
    { id: 'designer', name: 'UX Designer', icon: '✨' }
];

export const difficultyColors = {
    easy: 'badge-success',
    medium: 'badge-warning',
    hard: 'badge-primary'
};

export const categoryColors: Record<string, string> = {
    behavioral: 'bg-blue-500/20 text-blue-400',
    technical: 'bg-purple-500/20 text-purple-400',
    'system-design': 'bg-orange-500/20 text-orange-400',
    coding: 'bg-green-500/20 text-green-400',
    'case-study': 'bg-pink-500/20 text-pink-400',
    product: 'bg-cyan-500/20 text-cyan-400',
    leadership: 'bg-yellow-500/20 text-yellow-400'
};
