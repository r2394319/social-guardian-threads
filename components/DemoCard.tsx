import React from 'react';
import { AnalysisResult } from '../types';
import { X, ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

interface Props {
  result: AnalysisResult;
  onClose: () => void;
}

const DemoCard: React.FC<Props> = ({ result, onClose }) => {
  const getColors = (level: string) => {
    switch (level) {
      case 'HIGH': return 'text-cyber-neonRed border-cyber-neonRed shadow-[0_0_20px_rgba(255,0,57,0.3)]';
      case 'MEDIUM': return 'text-yellow-400 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.3)]';
      case 'LOW': return 'text-cyber-neonGreen border-cyber-neonGreen shadow-[0_0_20px_rgba(57,255,20,0.3)]';
      default: return 'text-white border-white';
    }
  };

  const getIcon = (level: string) => {
    switch(level) {
      case 'HIGH': return <ShieldAlert className="w-6 h-6" />;
      case 'MEDIUM': return <Shield className="w-6 h-6" />;
      default: return <ShieldCheck className="w-6 h-6" />;
    }
  };

  const colorClass = getColors(result.level);

  return (
    <div className="relative w-full max-w-sm bg-cyber-dark/95 backdrop-blur-sm border border-cyber-gray p-0 overflow-hidden font-sans z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 bg-white/5 border-b border-cyber-gray">
        <div className="flex items-center gap-2 text-gray-300 text-sm font-bold tracking-wider">
          {getIcon(result.level)}
          <span>ANALYSIS REPORT</span>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col items-center">
        {/* Score Box */}
        <div className={`w-full bg-black/40 border-2 rounded-lg p-4 text-center mb-6 ${colorClass} transition-all duration-500`}>
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">Hostility Score</div>
            <div className="text-5xl font-mono font-bold tracking-tighter tabular-nums">
                {result.score}%
            </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 w-full">
            {result.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-cyber-gray border border-gray-700 text-gray-300 text-xs rounded-full">
                    {tag}
                </span>
            ))}
        </div>

        {/* Suggestion */}
        <div className="w-full text-sm text-gray-300 border-l-2 border-gray-600 pl-4 py-1 leading-relaxed">
            {result.suggestion}
        </div>
      </div>
      
      {/* Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-700 to-transparent opacity-50"></div>
    </div>
  );
};

export default DemoCard;