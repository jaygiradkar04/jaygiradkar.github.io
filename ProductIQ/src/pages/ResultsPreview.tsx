import { useAssessmentStore } from '@/store/useAssessmentStore';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RadarChart } from '@/components/charts/RadarChart';
import { Mail, ArrowRight } from 'lucide-react';
import { AssessmentPhase } from '@/types';

export function ResultsPreview() {
  const { results, setCurrentPhase } = useAssessmentStore();

  if (!results) return null;

  const handleGetResults = () => {
    setCurrentPhase(AssessmentPhase.EMAIL_CAPTURE);
  };

  return (
    <div className="animate-fade-in text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Your Product IQ Score
      </h1>
      <p className="text-gray-600 mb-8">
        Here's a preview of your results. Enter your email to see the full breakdown!
      </p>

      {/* Score Display */}
      <Card variant="elevated" className="mb-8 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 px-8 py-6">
          <div className="flex items-center justify-center mb-2">
            <span className="text-6xl md:text-7xl font-bold text-white animate-scale-in">
              {Math.round(results.overallScore)}
            </span>
            <span className="text-2xl text-white/80 ml-2">/100</span>
          </div>
          <Badge level={results.levelBadge} className="mt-2" />
        </div>
        <CardContent className="py-8">
          <RadarChart pillarScores={results.pillarScores} />
        </CardContent>
      </Card>

      {/* Teaser */}
      <Card variant="bordered" className="mb-8 p-6">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mr-4">
            <Mail className="w-5 h-5 text-secondary-600" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 mb-2">Unlock Your Full Results</h3>
            <p className="text-gray-600 text-sm">
              Get your detailed strengths & weaknesses analysis, personalized career recommendations,
              and tips to improve your product management skills.
            </p>
          </div>
        </div>
      </Card>

      {/* CTA */}
      <Button onClick={handleGetResults} size="lg">
        Get Detailed Results
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
}