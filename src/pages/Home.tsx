import { useState } from 'react';
import { motion } from 'motion/react';
import { FileCheck, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import UploadResume from '../components/UploadResume.jsx';
import UploadJobDescription from '../components/UploadJobDescription.jsx';
import Loading from '../components/Loading.jsx';
import { analyzeResumeApi } from '../services/api.js';
import { AnalysisData } from '../types.js';

interface HomeProps {
  onAnalysisComplete: (data: AnalysisData) => void;
}

export default function Home({ onAnalysisComplete }: HomeProps) {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string | File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Derive if inputs are valid to enable submission
  const isReady = !!resumeFile && (
    (typeof jobDescription === 'string' && jobDescription.trim().length > 10) ||
    (jobDescription instanceof File)
  );

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription) return;

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeResumeApi(resumeFile, jobDescription);
      onAnalysisComplete(result);
    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.error || 
        err.message || 
        'An error occurred while analyzing your documents. Please verify your connection or try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div id="home-page-container" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div id="home-hero" className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-md font-mono font-extrabold text-2xl"
        >
          R
        </motion.div>

        <motion.h1
          id="home-title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="mt-6 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl uppercase"
        >
          Resume<span className="text-zinc-500 font-bold">Analyzer</span>
        </motion.h1>

        <motion.p
          id="home-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mx-auto mt-4 max-w-xl text-xs sm:text-sm font-bold text-zinc-400 uppercase tracking-widest leading-relaxed"
        >
          Instantly evaluate and align your resume with any job posting using Google's advanced Gemini intelligence.
        </motion.p>
      </div>

      {/* Upload Panel Card */}
      <motion.div
        id="home-upload-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mt-12 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8"
      >
        <div className="grid gap-8 md:grid-cols-2">
          {/* Left Column: Upload Resume */}
          <UploadResume onFileSelect={setResumeFile} selectedFile={resumeFile} />

          {/* Right Column: Paste/Upload JD */}
          <UploadJobDescription onSelect={setJobDescription} selectedVal={jobDescription} />
        </div>

        {/* Global Error Banner */}
        {error && (
          <div id="home-error-banner" className="mt-8 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-xs text-red-700 border border-red-100">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            <div className="flex-1 leading-relaxed">
              <span className="font-bold uppercase tracking-wider text-[11px] block mb-1">Analysis Failed</span> {error}
            </div>
          </div>
        )}

        {/* Submission Row */}
        <div id="home-action-row" className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
              {!resumeFile && '• Upload your resume file '}
              {(!jobDescription || (typeof jobDescription === 'string' && jobDescription.trim().length <= 10)) && '• Provide a complete job description'}
              {isReady && '✓ Ready to perform professional ATS diagnostics'}
            </span>
          </div>

          <button
            id="start-analysis-btn"
            type="button"
            disabled={!isReady}
            onClick={handleAnalyze}
            className={`group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-all sm:w-auto cursor-pointer ${
              isReady
                ? 'bg-zinc-900 hover:bg-zinc-800 active:scale-98'
                : 'bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Analyze Compatibility
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.div>

      {/* Footer Branding */}
      <footer id="home-footer" className="mt-16 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
        <p>Built securely using deep semantic learning algorithms in AI Studio.</p>
        <p className="mt-1 text-zinc-400/80 font-semibold text-[9px]">Your documents are processed temporarily in-memory and never persisted.</p>
      </footer>
    </div>
  );
}
