import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAssessment } from '@/hooks/useAssessment';
import { Sparkles, Target, TrendingUp, Users, Lightbulb, ChevronRight, Star } from 'lucide-react';

export function LandingPage() {
  const { startAssessment } = useAssessment();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-secondary-100 rounded-full text-secondary-700 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
          <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
          Free Assessment • 5 Minutes • 25 Questions
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
          Discover Your{' '}
          <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Product IQ
          </span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
          Measure your product management skills across 5 key pillars and get personalized insights
          to advance your career.
        </p>
        <Button
          onClick={startAssessment}
          size="lg"
          className="animate-pulse-slow"
        >
          Take the Assessment
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
        </Button>
      </div>

      {/* Animated IQ Meter */}
      <div className="flex justify-center mb-12 sm:mb-16 px-4">
        <Card variant="elevated" className="p-6 sm:p-8 w-full max-w-md">
          <div className="relative">
            <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#meterGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="212"
                  strokeDashoffset="53"
                  className="animate-pulse-slow"
                />
                <defs>
                  <linearGradient id="meterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl sm:text-4xl font-bold text-gray-900">75</span>
                <span className="text-xs sm:text-sm text-gray-500">Sample Score</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* How It Works */}
      <div className="mb-12 sm:mb-16 px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-6 sm:mb-8">How It Works</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {[
            {
              step: 1,
              title: 'Answer Questions',
              description: 'Complete 25 engaging questions covering 5 product management pillars.',
              icon: Target,
            },
            {
              step: 2,
              title: 'Get Your Score',
              description: 'Receive your Product IQ score with detailed pillar breakdown.',
              icon: TrendingUp,
            },
            {
              step: 3,
              title: 'Gain Insights',
              description: 'Discover your strengths and areas for improvement.',
              icon: Star,
            },
          ].map(({ step, title, description, icon: Icon }) => (
            <Card key={step} variant="bordered" className="p-4 sm:p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="text-xs sm:text-sm font-medium text-primary-600 mb-1 sm:mb-2">Step {step}</div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">{title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Pillars */}
      <div className="mb-12 sm:mb-16 px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-6 sm:mb-8">5 Key Pillars</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {[
            { name: 'Strategy', icon: Target, color: 'from-blue-500 to-cyan-500' },
            { name: 'Execution', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
            { name: 'Analytics', icon: Lightbulb, color: 'from-amber-500 to-orange-500' },
            { name: 'Leadership', icon: Users, color: 'from-purple-500 to-violet-500' },
            { name: 'Innovation', icon: Sparkles, color: 'from-pink-500 to-rose-500' },
          ].map(({ name, icon: Icon, color }) => (
            <div key={name} className="text-center">
              <div className={`w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-2 sm:mb-3 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-gray-700">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Question Preview */}
      <Card variant="elevated" className="p-6 sm:p-8 mb-12 sm:mb-16 mx-4">
        <div className="text-center mb-4 sm:mb-6">
          <span className="text-xs sm:text-sm font-medium text-secondary-600">Sample Question</span>
        </div>
        <p className="text-base sm:text-lg text-gray-800 text-center mb-4 sm:mb-6">
          "When defining a product roadmap, what is your primary focus?"
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-2xl mx-auto">
          {[
            'Aligning with business goals',
            'Customer feature requests',
            'Competitor strategies',
            'Short-term revenue',
          ].map((option, index) => (
            <div
              key={index}
              className="px-3 py-2 sm:px-4 sm:py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 text-xs sm:text-sm text-center"
            >
              {option}
            </div>
          ))}
        </div>
      </Card>

      {/* CTA */}
      <div className="text-center px-4">
        <Button onClick={startAssessment} size="lg">
          Start Your Assessment
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
        </Button>
        <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
          No signup required • Results in 5 minutes
        </p>
      </div>
    </div>
  );
}