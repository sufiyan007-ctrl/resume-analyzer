import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Result from './pages/Result.jsx';
import { AnalysisData } from './types.js';

function AppContent() {
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const navigate = useNavigate();

  const handleAnalysisComplete = (data: AnalysisData) => {
    setAnalysisData(data);
    navigate('/result');
  };

  const handleReset = () => {
    setAnalysisData(null);
    navigate('/');
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main id="app-main-content" className="flex-1">
        <Routes>
          <Route 
            path="/" 
            element={<Home onAnalysisComplete={handleAnalysisComplete} />} 
          />
          <Route 
            path="/result" 
            element={<Result data={analysisData} onReset={handleReset} />} 
          />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
