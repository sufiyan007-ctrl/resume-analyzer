import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Loader2, CheckCircle2 } from 'lucide-react';

const STEPS = [
  'Reading resume structure...',
  'Extracting document content...',
  'Parsing job descriptions...',
  'Aligning required skills...',
  'Evaluating experience context...',
  'Generating optimization suggestions...',
  'Assembling your personalized ATS dashboard...',
];

export default function Loading() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      id="loading-container" 
      className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* outer pulse circle */}
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-200 opacity-75"></span>
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-lg">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>

      <motion.h2 
        id="loading-title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 font-display text-2xl font-bold tracking-tight text-slate-900"
      >
        Analyzing Your Profile
      </motion.h2>

      <p id="loading-subtitle" className="mt-2 text-sm text-slate-500">
        Please wait. Our AI-driven engine is running full resume alignment checks.
      </p>

      {/* Progress steps visualization */}
      <div id="loading-steps-list" className="mt-8 w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;
          
          return (
            <div 
              key={idx} 
              className={`flex items-center gap-3 py-1.5 text-left text-sm transition-all duration-300 ${
                isDone ? 'text-slate-400' : isCurrent ? 'text-slate-900 font-medium' : 'text-slate-300'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="h-4.5 w-4.5 text-slate-500 shrink-0" />
              ) : isCurrent ? (
                <Loader2 className="h-4.5 w-4.5 animate-spin text-black shrink-0" />
              ) : (
                <div className="h-4.5 w-4.5 rounded-full border border-slate-200 shrink-0" />
              )}
              <span>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
