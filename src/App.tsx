import { useState } from 'react';
import { MainInputScreen } from './components/MainInputScreen';
import { AnalysisLoadingScreen } from './components/AnalysisLoadingScreen';
import { ResultScreen } from './components/ResultScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'input' | 'loading' | 'result'>('input');

  const handleAnalyze = () => {
    setCurrentScreen('loading');
    // Simulate API call
    setTimeout(() => {
      setCurrentScreen('result');
    }, 3000);
  };

  const handleReset = () => {
    setCurrentScreen('input');
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {currentScreen === 'input' && <MainInputScreen onAnalyze={handleAnalyze} />}
        {currentScreen === 'loading' && <AnalysisLoadingScreen />}
        {currentScreen === 'result' && <ResultScreen onReset={handleReset} />}
      </div>
    </div>
  );
}
