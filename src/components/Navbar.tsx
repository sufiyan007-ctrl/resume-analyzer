import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header 
      id="app-navbar" 
      className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link 
          id="nav-logo-link" 
          to="/" 
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold text-sm font-mono">
            R
          </div>
          <span className="font-bold text-lg tracking-tight uppercase text-zinc-900">
            Resume<span className="text-zinc-500">Analyzer</span>
          </span>
        </Link>
        
        <nav id="nav-menu" className="flex items-center gap-6">
          <Link 
            id="nav-home-btn" 
            to="/" 
            className="text-sm font-bold text-zinc-500 hover:text-zinc-900 uppercase tracking-wider text-[11px]"
          >
            New Analysis
          </Link>
          <div className="h-8 w-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500 font-mono">
            AI
          </div>
        </nav>
      </div>
    </header>
  );
}

