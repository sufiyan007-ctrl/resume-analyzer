import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { AnalysisData } from '../types.js';
import MatchScore from './MatchScore.jsx';
import ATSScore from './ATSScore.jsx';
import SkillChart from './SkillChart.jsx';
import SkillGapAnalysis from './SkillGapAnalysis.jsx';
import SecondaryScores from './SecondaryScores.jsx';
import Strengths from './Strengths.jsx';
import Weaknesses from './Weaknesses.jsx';
import Suggestions from './Suggestions.jsx';
import Summary from './Summary.jsx';

interface DashboardProps {
  data: AnalysisData;
  onReset: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function Dashboard({ data, onReset }: DashboardProps) {
  return (
    <motion.div
      id="dashboard-container"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      {/* Header Dashboard Utility Row */}
      <div id="dashboard-header-row" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">
            Report ID: RA-{Math.floor(Math.random() * 8999) + 1000}-X
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 mt-0.5">
            Applicant Fit Diagnostics
          </h2>
        </div>
        <button
          id="reanalyze-btn"
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800"
        >
          <RefreshCw className="h-4 w-4" />
          Analyze New Resume
        </button>
      </div>

      {/* Bento Grid Container */}
      <div id="bento-grid-main" className="grid grid-cols-12 gap-6 items-stretch">
        
        {/* ROW 1: Overall Match, ATS Optimization, Skill Gap Analysis */}
        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <MatchScore score={data.overallScore} />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <ATSScore
            atsScore={data.atsScore}
            experienceScore={data.experienceScore}
            educationScore={data.educationScore}
            communicationScore={data.communicationScore}
            skillMatch={data.skillMatch}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <SkillGapAnalysis
            matchedSkills={data.matchedSkills}
            missingSkills={data.missingSkills}
            skillMatch={data.skillMatch}
          />
        </motion.div>

        {/* ROW 2: AI Summary, Secondary Scores, Critical Suggestions */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <Summary summary={data.summary} />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <SecondaryScores
            educationScore={data.educationScore}
            communicationScore={data.communicationScore}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <Suggestions suggestions={data.suggestions} />
        </motion.div>

        {/* ROW 3: Dimension Performance (Chart), Strengths, Weaknesses */}
        <motion.div variants={itemVariants} className="col-span-12 lg:col-span-6">
          <SkillChart
            atsScore={data.atsScore}
            skillMatch={data.skillMatch}
            experienceScore={data.experienceScore}
            educationScore={data.educationScore}
            communicationScore={data.communicationScore}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <Strengths strengths={data.strengths} />
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-12 md:col-span-6 lg:col-span-3">
          <Weaknesses weaknesses={data.weaknesses} />
        </motion.div>

      </div>
    </motion.div>
  );
}

