import { useEffect } from 'react';
import { useAssessment } from './hooks/useAssessment';
import { Layout } from './components/layout/Layout';
import { LandingPage } from './pages/LandingPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { ResultsPreview } from './pages/ResultsPreview';
import { EmailCapture } from './pages/EmailCapture';
import { DetailedResults } from './pages/DetailedResults';
import { AssessmentPhase } from './types';

function App() {
  const { currentPhase, loadFromStorage, resetAssessment } = useAssessment();

  useEffect(() => {
    try {
      console.log('Loading from storage...');
      loadFromStorage();
      console.log('Loaded successfully');
    } catch (error) {
      console.error('Error loading from storage:', error);
      // Clear localStorage and reset
      localStorage.clear();
      resetAssessment();
    }
  }, [loadFromStorage, resetAssessment]);

  // Debug: Log current phase
  useEffect(() => {
    console.log('Current Phase:', currentPhase);
    console.log('App rendered successfully');
  }, [currentPhase]);

  // Debug: Add keyboard shortcut to reset (Ctrl+Shift+R)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        e.preventDefault();
        console.log('Resetting assessment...');
        resetAssessment();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [resetAssessment]);

  const renderPage = () => {
    try {
      switch (currentPhase) {
        case AssessmentPhase.LANDING:
          return <LandingPage />;
        case AssessmentPhase.ASSESSMENT:
          return <AssessmentPage />;
        case AssessmentPhase.RESULTS_PREVIEW:
          return <ResultsPreview />;
        case AssessmentPhase.EMAIL_CAPTURE:
          return <EmailCapture />;
        case AssessmentPhase.DETAILED_RESULTS:
          return <DetailedResults />;
        default:
          return <LandingPage />;
      }
    } catch (error) {
      console.error('Error rendering page:', error);
      return (
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">An error occurred. Please refresh the page.</p>
          <button
            onClick={resetAssessment}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg"
          >
            Reset Assessment
          </button>
        </div>
      );
    }
  };

  return (
    <Layout>
      {/* Debug Reset Button - Always show for now */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={resetAssessment}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 transition-colors text-sm font-medium"
          title="Reset Assessment (Ctrl+Shift+R)"
        >
          Reset
        </button>
      </div>
      {renderPage()}
    </Layout>
  );
}

export default App;