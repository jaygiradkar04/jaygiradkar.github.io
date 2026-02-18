import { useState, useEffect } from 'react';
import { useAssessment } from '@/hooks/useAssessment';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { MultipleChoice } from '@/components/questions/MultipleChoice';
import { SliderQuestion } from '@/components/questions/SliderQuestion';
import { DragDrop } from '@/components/questions/DragDrop';
import { QuestionType, Pillar } from '@/types';
import { ChevronRight, Target, TrendingUp, BarChart3, Users, Lightbulb } from 'lucide-react';
import { cn } from '@/utils/cn';

const pillarIcons: Record<Pillar, React.ElementType> = {
  [Pillar.STRATEGY]: Target,
  [Pillar.EXECUTION]: TrendingUp,
  [Pillar.ANALYTICS]: BarChart3,
  [Pillar.LEADERSHIP]: Users,
  [Pillar.INNOVATION]: Lightbulb,
};

const pillarColors: Record<Pillar, string> = {
  [Pillar.STRATEGY]: 'from-blue-500 to-cyan-500',
  [Pillar.EXECUTION]: 'from-green-500 to-emerald-500',
  [Pillar.ANALYTICS]: 'from-amber-500 to-orange-500',
  [Pillar.LEADERSHIP]: 'from-purple-500 to-violet-500',
  [Pillar.INNOVATION]: 'from-pink-500 to-rose-500',
};

export function AssessmentPage() {
  const { questions, currentQuestionIndex, responses, answerQuestion, nextQuestion, resetAssessment } = useAssessment();
  const [currentAnswer, setCurrentAnswer] = useState<string | number | string[] | null>(null);

  const question = questions[currentQuestionIndex];
  const response = responses.find(r => r.questionId === question?.id);

  useEffect(() => {
    // Reset answer when question changes
    if (response) {
      setCurrentAnswer(response.value);
    } else {
      setCurrentAnswer(null);
    }
  }, [currentQuestionIndex, response]);

  // Safety check: if question is invalid, reset assessment
  useEffect(() => {
    if (!question && questions.length > 0) {
      console.error('Invalid question index, resetting assessment');
      resetAssessment();
    }
  }, [question, questions.length, resetAssessment]);

  if (!question) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Loading assessment...</p>
      </div>
    );
  }

  const handleAnswer = (value: string | number | string[]) => {
    setCurrentAnswer(value);
    answerQuestion(question.id, value);
  };

  const handleNext = () => {
    if (currentAnswer !== null) {
      nextQuestion();
    }
  };

  const PillarIcon = pillarIcons[question.pillar];

  const renderQuestion = () => {
    switch (question.type) {
      case QuestionType.MULTIPLE_CHOICE:
        return (
          <MultipleChoice
            options={question.options || []}
            value={currentAnswer as string | undefined}
            onChange={(value) => handleAnswer(value)}
          />
        );
      case QuestionType.SLIDER:
        return (
          <SliderQuestion
            min={question.min || 0}
            max={question.max || 10}
            value={currentAnswer as number | undefined}
            onChange={(value) => handleAnswer(value)}
          />
        );
      case QuestionType.DRAG_DROP:
        return (
          <DragDrop
            options={question.options || []}
            value={currentAnswer as string[] | undefined}
            onChange={(value) => handleAnswer(value)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Progress */}
      <div className="mb-6 sm:mb-8">
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
      </div>

      {/* Pillar Indicator */}
      <div className="flex items-center justify-center mb-4 sm:mb-6">
        <div className={cn(
          'flex items-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r text-white text-xs sm:text-sm font-medium',
          pillarColors[question.pillar]
        )}>
          <PillarIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
          {question.pillar.charAt(0).toUpperCase() + question.pillar.slice(1)}
        </div>
      </div>

      {/* Question Card */}
      <Card variant="elevated" className="animate-slide-up">
        <CardContent className="py-6 sm:py-8">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 text-center mb-6 sm:mb-8 px-2">
            {question.text}
          </h2>
          {renderQuestion()}
        </CardContent>
        <CardFooter className="flex justify-between items-center bg-gray-50 flex-wrap gap-2">
          <div className="text-xs sm:text-sm text-gray-500">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
          <Button
            onClick={handleNext}
            disabled={currentAnswer === null}
            className="min-w-24 sm:min-w-32"
          >
            {currentQuestionIndex === questions.length - 1 ? 'See Results' : 'Next'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardFooter>
      </Card>

      {/* Progress Dots */}
      <div className="flex justify-center mt-6 sm:mt-8 space-x-1.5 sm:space-x-2 overflow-x-auto pb-2">
        {questions.map((_, index) => (
          <div
            key={index}
            className={cn(
              'w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 flex-shrink-0',
              index === currentQuestionIndex
                ? 'w-3 sm:w-4 bg-primary-500'
                : index < currentQuestionIndex
                ? 'bg-primary-300'
                : 'bg-gray-300'
            )}
          />
        ))}
      </div>
    </div>
  );
}