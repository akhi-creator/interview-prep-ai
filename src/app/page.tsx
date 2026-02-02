import Link from 'next/link';
import {
  Sparkles,
  Play,
  MessageSquare,
  BarChart3,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Trophy
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'AI Mock Interviews',
    description: 'Practice with an AI interviewer that adapts to your responses and provides real-time feedback.'
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Track your progress with detailed analytics and identify areas for improvement.'
  },
  {
    icon: Building2,
    title: 'Company-Specific Prep',
    description: 'Prepare for interviews at top companies with tailored question sets and insights.'
  },
  {
    icon: Users,
    title: 'Peer Practice',
    description: 'Schedule mock interviews with other candidates to practice together.'
  },
  {
    icon: Zap,
    title: 'Instant Feedback',
    description: 'Get immediate AI-powered feedback on your answers, including tone and clarity analysis.'
  },
  {
    icon: Trophy,
    title: 'Gamified Learning',
    description: 'Earn achievements, maintain streaks, and compete on leaderboards.'
  }
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    avatar: 'SC',
    content: 'InterviewAI helped me prepare for my Google interviews. The AI feedback was incredibly accurate and helped me improve my communication skills.',
    rating: 5
  },
  {
    name: 'James Wilson',
    role: 'PM at Meta',
    avatar: 'JW',
    content: 'The company-specific preparation was a game changer. I knew exactly what to expect and felt fully prepared.',
    rating: 5
  },
  {
    name: 'Priya Patel',
    role: 'Senior SWE at Amazon',
    avatar: 'PP',
    content: 'Best investment in my career. The system design practice and real-time feedback helped me land my dream job.',
    rating: 5
  }
];

const stats = [
  { value: '50K+', label: 'Users Prepared' },
  { value: '92%', label: 'Success Rate' },
  { value: '10K+', label: 'Questions' },
  { value: '500+', label: 'Companies' }
];

const companies = ['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix'];

export default function Home() {
  return (
    <div className="min-h-screen bg-[hsl(222,47%,11%)] overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-violet-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">InterviewAI</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-gray-400 hover:text-white transition-colors">Features</Link>
              <Link href="#testimonials" className="text-gray-400 hover:text-white transition-colors">Testimonials</Link>
              <Link href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link>
              <Link href="/questions" className="text-gray-400 hover:text-white transition-colors">Questions</Link>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/login" className="text-gray-300 hover:text-white transition-colors font-medium">
                Log in
              </Link>
              <Link
                href="/dashboard"
                className="px-5 py-2.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              AI-Powered Interview Preparation
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Ace Your Next
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"> Interview</span>
              <br />With AI Coaching
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Practice with our AI interviewer, get instant feedback, and track your progress.
              Join 50,000+ professionals who landed their dream jobs.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href="/dashboard"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-2xl hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-violet-500/25"
              >
                Start Free Practice
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo"
                className="flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 transition-colors"
              >
                <Play className="w-5 h-5" />
                Watch Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mock Interview Preview */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(222,47%,11%)] via-transparent to-transparent z-10 pointer-events-none" />
            <div className="relative rounded-3xl border border-white/10 bg-[hsl(217,33%,14%)] p-2 shadow-2xl shadow-violet-500/10 overflow-hidden">
              <div className="rounded-2xl bg-[hsl(217,33%,17%)] overflow-hidden">
                {/* Browser Header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-[hsl(217,33%,25%)] rounded-lg px-4 py-1.5 text-sm text-gray-400 text-center">
                      interviewai.com/practice
                    </div>
                  </div>
                </div>

                {/* Interview Preview */}
                <div className="p-8">
                  <div className="flex gap-8">
                    {/* AI Interviewer */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-white">AI Interviewer</span>
                            <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-full">System Design</span>
                          </div>
                          <div className="bg-[hsl(217,33%,20%)] rounded-2xl rounded-tl-none p-4 text-gray-300">
                            How would you design a URL shortening service like bit.ly? Please walk me through your approach, considering scalability and reliability.
                          </div>
                        </div>
                      </div>

                      {/* User Response */}
                      <div className="flex items-start gap-4 flex-row-reverse">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0 text-white font-semibold">
                          AJ
                        </div>
                        <div className="flex-1">
                          <div className="bg-violet-500/10 border border-violet-500/20 rounded-2xl rounded-tr-none p-4 text-gray-300">
                            I&apos;d start by clarifying the requirements. We need to handle URL shortening, redirection, and analytics. For scale, I&apos;d estimate about 100M URLs per day...
                          </div>
                          <div className="flex items-center gap-3 mt-3 justify-end">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                              Recording...
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Feedback */}
                    <div className="w-72 space-y-4">
                      <div className="bg-[hsl(217,33%,20%)] rounded-xl p-4">
                        <h4 className="text-sm font-semibold text-gray-400 mb-3">Real-time Analysis</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-400">Clarity</span>
                              <span className="text-green-400">92%</span>
                            </div>
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div className="h-full w-[92%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-400">Confidence</span>
                              <span className="text-violet-400">85%</span>
                            </div>
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div className="h-full w-[85%] bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-gray-400">Technical Depth</span>
                              <span className="text-cyan-400">78%</span>
                            </div>
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <div className="h-full w-[78%] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-sm text-violet-400 font-medium mb-2">
                          <Zap className="w-4 h-4" />
                          AI Tip
                        </div>
                        <p className="text-sm text-gray-400">
                          Great start! Consider discussing the hashing algorithm and how you&apos;d handle collisions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Logos */}
          <div className="mt-20 text-center">
            <p className="text-sm text-gray-500 mb-6">Trusted by candidates who landed jobs at</p>
            <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap opacity-50">
              {companies.map((company) => (
                <span key={company} className="text-xl md:text-2xl font-bold text-gray-400">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent"> Succeed</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive tools designed to help you prepare, practice, and ace your interviews.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5 hover:border-violet-500/30 transition-all duration-300 hover:transform hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-24 px-6 bg-[hsl(217,33%,14%)]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Loved by
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent"> Thousands</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See what our users say about their interview preparation journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-6 rounded-2xl bg-[hsl(217,33%,17%)] border border-white/5"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple, Transparent
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent"> Pricing</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Start free and upgrade when you&apos;re ready for more.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="p-8 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
              <h3 className="text-xl font-semibold text-white mb-2">Free</h3>
              <p className="text-gray-400 mb-6">Perfect to get started</p>
              <div className="text-4xl font-bold text-white mb-6">
                $0<span className="text-lg text-gray-500 font-normal">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['3 AI mock interviews/month', '50 practice questions', 'Basic feedback', 'Community access'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block w-full py-3 text-center border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 border border-violet-500/30 relative transform scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-semibold rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Pro</h3>
              <p className="text-violet-200 mb-6">For serious candidates</p>
              <div className="text-4xl font-bold text-white mb-6">
                $29<span className="text-lg text-violet-200 font-normal">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Unlimited AI interviews', 'All 10,000+ questions', 'Detailed feedback & analytics', 'Company-specific prep', 'Resume review', 'Priority support'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup?plan=pro"
                className="block w-full py-3 text-center bg-white text-violet-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="p-8 rounded-2xl bg-[hsl(217,33%,14%)] border border-white/5">
              <h3 className="text-xl font-semibold text-white mb-2">Enterprise</h3>
              <p className="text-gray-400 mb-6">For teams & companies</p>
              <div className="text-4xl font-bold text-white mb-6">
                Custom
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Pro', 'Team management', 'Custom question banks', 'API access', 'Dedicated support', 'SSO integration'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="block w-full py-3 text-center border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                No credit card required
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Land Your Dream Job?
              </h2>
              <p className="text-xl text-violet-200 mb-8 max-w-2xl mx-auto">
                Join thousands of successful candidates. Start practicing today.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-600 font-semibold rounded-2xl hover:bg-gray-100 transition-colors"
              >
                Start Free Practice
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">InterviewAI</span>
            </div>

            <div className="flex items-center gap-8">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms</Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link>
            </div>

            <p className="text-gray-500 text-sm">
              © 2024 InterviewAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
