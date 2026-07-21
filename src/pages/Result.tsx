import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from '../components/Dashboard.jsx';
import { AnalysisData } from '../types.js';

interface ResultProps {
  data: AnalysisData | null;
  onReset: () => void;
}

export default function Result({ data, onReset }: ResultProps) {
  const navigate = useNavigate();

  // Redirect to home if there's no data to visualize
  useEffect(() => {
    if (!data) {
      navigate('/');
    }
  }, [data, navigate]);

  if (!data) {
    return null;
  }

  return (
    <div id="result-page-container" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Dashboard data={data} onReset={onReset} />
    </div>
  );
}
