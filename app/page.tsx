"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function HomePage() {
  return (
    <div className="app-background min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-[var(--border-subtle)] backdrop-blur-sm bg-[var(--bg-primary)]/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg" />
              <span className="text-xl font-semibold text-white">InterviewPilot</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="text-[var(--text-secondary)] hover:text-white transition-colors text-sm font-medium"
              >
                Dashboard
              </Link>
              <Link
                href="/interview/setup"
                className="btn-primary"
              >
                Start Interview
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="py-24 text-center fade-in">
          <StatusBadge status="active" label="AI-Powered Analysis" size="md" />
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mt-6 mb-6 leading-tight">
            Improve Your Interview<br />
            Presence with AI
          </h1>
          
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed mb-12">
            Get real-time feedback on your communication style, body language, and confidence. 
            InterviewPilot analyzes your behavioral patterns to help you perform better in interviews.
          </p>

          <div className="flex justify-center gap-4 mb-8">
            <Link href="/interview/setup" className="btn-primary text-lg px-8 py-4">
              Start Practice Session
            </Link>
            <Link href="#features" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </Link>
          </div>

          <p className="text-sm text-[var(--text-tertiary)]">
            No signup required • Free to use • Privacy-focused
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">Real-time</div>
              <p className="text-[var(--text-secondary)]">Behavioral Analysis</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">Multi-modal</div>
              <p className="text-[var(--text-secondary)]">Audio, Video, Text</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">Actionable</div>
              <p className="text-[var(--text-secondary)]">Improvement Insights</p>
            </div>
          </Card>
        </div>

        {/* Features */}
        <div id="features" className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Comprehensive Behavioral Analysis
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Our AI analyzes multiple dimensions of your interview performance to provide 
              detailed, personalized feedback.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Eye Contact Analysis</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Tracks camera engagement and visual connection strength to help you maintain 
                    confident eye contact throughout the interview.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Voice Analysis</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Measures speaking pace, filler word usage, and tone stability to help you 
                    communicate with clarity and confidence.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Communication Quality</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Evaluates answer structure, clarity, and storytelling to ensure your 
                    responses are well-organized and impactful.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Facial Expression Tracking</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Analyzes facial cues to detect confidence levels, nervousness indicators, 
                    and emotional authenticity.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Performance Metrics</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Receive comprehensive scoring across confidence, communication, engagement, 
                    and overall interview presence.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-rose-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Actionable Feedback</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Get specific, implementable suggestions to improve your interview 
                    performance based on your behavioral patterns.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              A simple three-step process to improve your interview skills
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Choose Interview Type</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Select from behavioral, technical, or general interview scenarios tailored 
                to your needs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Practice with AI</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Answer questions while our AI analyzes your communication patterns, body language, 
                and confidence in real-time.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Review & Improve</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Get detailed feedback with specific suggestions on what to improve and track 
                your progress over time.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pb-24">
          <Card className="text-center py-16 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to improve your interview skills?
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Start practicing now and get instant AI-powered feedback on your performance.
            </p>
            <Link href="/interview/setup" className="btn-primary text-lg px-8 py-4 inline-block">
              Start Your First Session
            </Link>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-[var(--text-tertiary)]">
            © 2026 InterviewPilot. Built with AI to help you succeed.
          </p>
        </div>
      </footer>
    </div>
  );
}
