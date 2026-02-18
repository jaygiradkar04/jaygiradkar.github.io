import { useAssessment } from '@/hooks/useAssessment';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RadarChart } from '@/components/charts/RadarChart';
import { Pillar } from '@/types';
import {
  Target,
  TrendingUp,
  BarChart3,
  Users,
  Lightbulb,
  Share2,
  RefreshCw,
  Trophy,
  AlertCircle,
  Briefcase
} from 'lucide-react';
import { cn } from '@/utils/cn';

const pillarInfo: Record<Pillar, { icon: React.ElementType; description: string; color: string }> = {
  [Pillar.STRATEGY]: {
    icon: Target,
    description: 'Your ability to define vision, set goals, and align product direction with business objectives.',
    color: 'from-blue-500 to-cyan-500',
  },
  [Pillar.EXECUTION]: {
    icon: TrendingUp,
    description: 'Your skills in delivering products, managing backlogs, and coordinating cross-functional teams.',
    color: 'from-green-500 to-emerald-500',
  },
  [Pillar.ANALYTICS]: {
    icon: BarChart3,
    description: 'Your proficiency in using data to make decisions, measure success, and identify opportunities.',
    color: 'from-amber-500 to-orange-500',
  },
  [Pillar.LEADERSHIP]: {
    icon: Users,
    description: 'Your capability to influence stakeholders, build alignment, and mentor team members.',
    color: 'from-purple-500 to-violet-500',
  },
  [Pillar.INNOVATION]: {
    icon: Lightbulb,
    description: 'Your aptitude for exploring new ideas, running experiments, and fostering creative solutions.',
    color: 'from-pink-500 to-rose-500',
  },
};

const careerRecommendations: Record<string, string[]> = {
  'Product Expert': [
    'Ready for VP of Product or Chief Product Officer roles',
    'Consider mentoring junior PMs or leading PM communities',
    'Explore board advisory opportunities',
  ],
  'Advanced PM': [
    'Ready for Senior PM or Group PM positions',
    'Focus on strategic initiatives and cross-functional leadership',
    'Consider MBA or executive education programs',
  ],
  'Intermediate PM': [
    'Growing well - focus on expanding your weaker areas',
    'Seek stretch projects in unfamiliar domains',
    'Build deeper expertise in your strongest pillar',
  ],
  'Developing PM': [
    'Good foundation - focus on building core PM skills',
    'Find a mentor in your areas of improvement',
    'Consider PM courses or certifications',
  ],
  'Beginner PM': [
    'Strong start - focus on fundamentals',
    'Learn from experienced PMs through shadowing',
    'Build a foundation in all 5 pillars equally',
  ],
};

export function DetailedResults() {
  const { results, userInfo, resetAssessment } = useAssessment();

  if (!results) return null;

  const handleShare = async (platform: 'linkedin' | 'twitter') => {
    const text = `I scored ${Math.round(results.overallScore)} on the Product IQ Assessment! My level: ${results.levelBadge}. Check yours at`;
    const url = window.location.origin;

    if (platform === 'linkedin') {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        '_blank'
      );
    } else {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
        '_blank'
      );
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success-600 bg-success-50';
    if (score >= 60) return 'text-primary-600 bg-primary-50';
    if (score >= 40) return 'text-warning-600 bg-warning-50';
    return 'text-error-600 bg-error-50';
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return 'bg-gradient-to-r from-success-400 to-success-500';
    if (score >= 60) return 'bg-gradient-to-r from-primary-400 to-primary-500';
    if (score >= 40) return 'bg-gradient-to-r from-warning-400 to-warning-500';
    return 'bg-gradient-to-r from-error-400 to-error-500';
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          {userInfo?.name ? `${userInfo.name}'s ` : 'Your '}Product IQ Results
        </h1>
        <p className="text-gray-600">Detailed analysis of your product management skills</p>
      </div>

      {/* Overall Score */}
      <Card variant="elevated" className="mb-8 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 px-8 py-8 text-center text-white">
          <div className="text-6xl md:text-7xl font-bold mb-2 animate-scale-in">
            {Math.round(results.overallScore)}
          </div>
          <div className="text-xl opacity-90 mb-4">out of 100</div>
          <Badge level={results.levelBadge} />
        </div>
        <CardContent className="py-6">
          <RadarChart pillarScores={results.pillarScores} />
        </CardContent>
      </Card>

      {/* Pillar Breakdown */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Pillar Breakdown</h2>
        <div className="space-y-4">
          {Object.entries(results.pillarScores).map(([pillar, score]) => {
            const info = pillarInfo[pillar as Pillar];
            const Icon = info.icon;
            const isStrength = results.strengths.includes(pillar as Pillar);
            const isWeakness = results.weaknesses.includes(pillar as Pillar);

            return (
              <Card key={pillar} variant="bordered" className="p-4">
                <div className="flex items-start">
                  <div className={cn(
                    'w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center flex-shrink-0 mr-4',
                    info.color
                  )}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center">
                        <span className="font-semibold text-gray-900 capitalize">{pillar}</span>
                        {isStrength && (
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-success-100 text-success-700 rounded-full">
                            Strength
                          </span>
                        )}
                        {isWeakness && (
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-warning-100 text-warning-700 rounded-full">
                            Focus Area
                          </span>
                        )}
                      </div>
                      <span className={cn('px-2 py-1 rounded-lg text-sm font-medium', getScoreColor(score))}>
                        {Math.round(score)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{info.description}</p>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={cn('h-full rounded-full transition-all duration-1000', getBarColor(score))}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card variant="bordered" className="p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-lg bg-success-100 flex items-center justify-center mr-3">
              <Trophy className="w-5 h-5 text-success-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Your Strengths</h3>
          </div>
          <ul className="space-y-2">
            {results.strengths.map((pillar) => (
              <li key={pillar} className="flex items-center text-gray-700">
                <span className="w-2 h-2 rounded-full bg-success-500 mr-3" />
                <span className="capitalize">{pillar}</span>
                <span className="ml-auto font-medium text-success-600">
                  {Math.round(results.pillarScores[pillar])}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="bordered" className="p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-lg bg-warning-100 flex items-center justify-center mr-3">
              <AlertCircle className="w-5 h-5 text-warning-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Areas to Improve</h3>
          </div>
          <ul className="space-y-2">
            {results.weaknesses.map((pillar) => (
              <li key={pillar} className="flex items-center text-gray-700">
                <span className="w-2 h-2 rounded-full bg-warning-500 mr-3" />
                <span className="capitalize">{pillar}</span>
                <span className="ml-auto font-medium text-warning-600">
                  {Math.round(results.pillarScores[pillar])}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Career Recommendations */}
      <Card variant="elevated" className="mb-8 p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 rounded-lg bg-secondary-100 flex items-center justify-center mr-3">
            <Briefcase className="w-5 h-5 text-secondary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Career Recommendations</h3>
        </div>
        <ul className="space-y-3">
          {careerRecommendations[results.levelBadge]?.map((rec, index) => (
            <li key={index} className="flex items-start text-gray-700">
              <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">
                {index + 1}
              </span>
              {rec}
            </li>
          ))}
        </ul>
      </Card>

      {/* Share & Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant="outline"
          onClick={() => handleShare('linkedin')}
          className="flex items-center justify-center"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share on LinkedIn
        </Button>
        <Button
          variant="outline"
          onClick={() => handleShare('twitter')}
          className="flex items-center justify-center"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share on Twitter
        </Button>
        <Button
          variant="ghost"
          onClick={resetAssessment}
          className="flex items-center justify-center"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Retake Assessment
        </Button>
      </div>
    </div>
  );
}