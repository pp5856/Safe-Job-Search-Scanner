import { useState } from 'react';
import { MainInputScreen } from './components/MainInputScreen';
import { AnalysisLoadingScreen } from './components/AnalysisLoadingScreen';
import { ResultScreen } from './components/ResultScreen';
import { AnalyzeResponse } from './api/api.types';

// App.tsx
export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'input' | 'loading' | 'result'>('input');
  // 결과 데이터를 저장할 State
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResponse | null>(null);

  const handleAnalyze = (result: AnalyzeResponse) => {
    setAnalysisResult(result);
    setCurrentScreen('loading');
    setTimeout(() => {
      setCurrentScreen('result');
    }, 1500);
  };

  const handleReset = () => {
    setCurrentScreen('input');
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {currentScreen === 'input' && <MainInputScreen onAnalyze={handleAnalyze} />}
        {currentScreen === 'loading' && <AnalysisLoadingScreen />}
        {currentScreen === 'result' && analysisResult && (
            <ResultScreen result={analysisResult} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
