import React, { useState } from 'react';
import { Terminal, Shield, FileCode, Play, Copy, Check, Download } from 'lucide-react';
import DemoCard from './components/DemoCard';
import { AnalysisResult } from './types';

// Mock Logic to simulate Python backend in browser
const simulateAnalysis = (text: string): AnalysisResult => {
  const keywords = ["笑死", "可悲", "戰神", "4%", "1450", "塔綠班", "巨嬰", "崩潰"];
  let score = 0;
  let foundTags = [];

  keywords.forEach(kw => {
    if (text.includes(kw)) {
      score += 15;
      foundTags.push(kw);
    }
  });

  // Random sentiment variance for demo
  score += Math.floor(Math.random() * 30);
  score = Math.min(score, 100);

  let level: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  let suggestion = "✅ 內容和平，可安心瀏覽。";
  let mainTag = "🕊️ 和平";

  if (score >= 70) {
    level = 'HIGH';
    suggestion = "⚠️ 此帳號充滿攻擊性，建議封鎖或忽略。";
    mainTag = "🔥 炎柱";
  } else if (score >= 35) {
    level = 'MEDIUM';
    suggestion = "👀 言論偏激，請謹慎互動。";
    mainTag = "⚡ 暴躁";
  }

  foundTags.unshift(mainTag);

  return {
    score,
    level,
    tags: [...new Set(foundTags)],
    suggestion
  };
};

// Raw file content strings for display
const FILES = {
  backend: {
    'main.py': `from fastapi import FastAPI, HTTPException\nfrom fastapi.middleware.cors import CORSMiddleware\nfrom pydantic import BaseModel\nfrom snownlp import SnowNLP\nimport uvicorn\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=["*"],\n    allow_credentials=True,\n    allow_methods=["*"],\n    allow_headers=["*"],\n)\n\n# ... (See full file in backend/main.py)`,
    'requirements.txt': `fastapi\nuvicorn\nsnownlp\npydantic`
  },
  extension: {
    'manifest.json': `{\n  "manifest_version": 3,\n  "name": "Social Guardian",\n  "permissions": ["activeTab", "scripting"],\n  "host_permissions": ["https://www.threads.net/*", "http://localhost:8000/*"],\n  ... \n}`,
    'content.js': `// Logic to scrape innerText and fetch localhost:8000\nconst text = document.body.innerText.slice(0, 2000);\nawait fetch("http://localhost:8000/analyze", ...);`,
    'styles.css': `#social-guardian-card {\n  position: fixed;\n  bottom: 80px;\n  right: 20px;\n  background: #111;\n  color: #fff;\n  ...\n}`
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'demo' | 'backend' | 'extension'>('demo');
  const [demoText, setDemoText] = useState('');
  const [demoResult, setDemoResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!demoText.trim()) return;
    setLoading(true);
    setDemoResult(null);
    setTimeout(() => {
      setDemoResult(simulateAnalysis(demoText));
      setLoading(false);
    }, 800);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-cyber-black text-gray-300 font-sans selection:bg-cyber-neonBlue selection:text-black">
      {/* Header */}
      <header className="border-b border-cyber-gray bg-cyber-dark/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyber-neonBlue rounded flex items-center justify-center text-black font-bold">
              <Shield size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">Social Guardian <span className="text-cyber-neonBlue text-xs font-mono px-2 py-0.5 border border-cyber-neonBlue/30 rounded bg-cyber-neonBlue/10">DEV HUB</span></h1>
          </div>
          <nav className="flex gap-1 bg-cyber-gray/50 p-1 rounded-lg">
            {[
              { id: 'demo', icon: Play, label: 'Live Simulation' },
              { id: 'backend', icon: Terminal, label: 'Python Backend' },
              { id: 'extension', icon: FileCode, label: 'Chrome Extension' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-cyber-neonBlue text-black shadow-[0_0_10px_rgba(0,243,255,0.3)]' 
                    : 'hover:bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        
        {/* DEMO TAB */}
        {activeTab === 'demo' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Analysis Simulation</h2>
                <p className="text-gray-400">
                  This tool simulates the Chrome Extension's behavior. Paste any text (e.g., from Threads) to see the Cyberpunk toxicity analysis card.
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    value={demoText}
                    onChange={(e) => setDemoText(e.target.value)}
                    placeholder="Paste suspicious text here... (Try including keywords like '笑死', '4%', '戰神')"
                    className="w-full h-64 bg-cyber-gray border border-gray-700 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-cyber-neonBlue focus:ring-1 focus:ring-cyber-neonBlue transition-all font-mono text-sm resize-none"
                  />
                  <div className="absolute bottom-4 right-4 text-xs text-gray-500">
                    {demoText.length} chars
                  </div>
                </div>
                
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !demoText}
                  className="w-full py-3 bg-cyber-neonBlue text-black font-bold rounded-lg hover:bg-[#4dffff] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_15px_rgba(0,243,255,0.2)] flex items-center justify-center gap-2"
                >
                  {loading ? 'ANALYZING...' : 'RUN ANALYSIS'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center bg-cyber-gray/30 rounded-xl border border-dashed border-gray-800 p-8 min-h-[400px]">
              {demoResult ? (
                <DemoCard result={demoResult} onClose={() => setDemoResult(null)} />
              ) : (
                <div className="text-center text-gray-600">
                  <Shield size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="font-mono text-sm">WAITING FOR INPUT...</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* BACKEND TAB */}
        {activeTab === 'backend' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-cyber-gray/30 p-6 rounded-lg border border-gray-800">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Terminal size={18} className="text-cyber-neonGreen" />
                Setup Instructions
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-400 font-mono">
                <li>Install Python 3.9+</li>
                <li>Create virtual env: <span className="text-cyber-neonGreen">python -m venv venv</span></li>
                <li>Install deps: <span className="text-cyber-neonGreen">pip install -r requirements.txt</span></li>
                <li>Run server: <span className="text-cyber-neonGreen">uvicorn main:app --reload</span></li>
                <li>Server will start at <span className="text-white">http://localhost:8000</span></li>
              </ol>
            </div>

            <div className="grid gap-8">
              {Object.entries(FILES.backend).map(([filename, content]) => (
                <div key={filename} className="border border-gray-800 rounded-lg overflow-hidden bg-[#0d0d0d]">
                  <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-gray-800">
                    <span className="text-sm font-mono text-gray-300">{filename}</span>
                    <button 
                      onClick={() => copyToClipboard(content, filename)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      {copied === filename ? <Check size={16} className="text-cyber-neonGreen"/> : <Copy size={16} />}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs font-mono text-gray-400 leading-relaxed">
                    <code>{content}</code>
                  </pre>
                  <div className="px-4 py-2 bg-cyber-neonBlue/5 text-cyber-neonBlue text-xs font-mono border-t border-gray-800 flex items-center gap-2">
                    <Download size={12} />
                    Full file available in file explorer: backend/{filename}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXTENSION TAB */}
        {activeTab === 'extension' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="bg-cyber-gray/30 p-6 rounded-lg border border-gray-800">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <FileCode size={18} className="text-cyber-neonBlue" />
                Installation Instructions
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-400 font-mono">
                <li>Open Chrome and go to <span className="text-cyber-neonBlue">chrome://extensions</span></li>
                <li>Enable <span className="text-white">Developer mode</span> (top right toggle)</li>
                <li>Click <span className="text-white">Load unpacked</span></li>
                <li>Select the <span className="text-cyber-neonBlue">extension</span> folder from this project</li>
                <li>Visit Threads.net and look for the "🛡️ 分析成分" button</li>
              </ol>
            </div>

            <div className="grid gap-8">
              {Object.entries(FILES.extension).map(([filename, content]) => (
                <div key={filename} className="border border-gray-800 rounded-lg overflow-hidden bg-[#0d0d0d]">
                  <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-gray-800">
                    <span className="text-sm font-mono text-gray-300">{filename}</span>
                    <button 
                      onClick={() => copyToClipboard(content, filename)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      {copied === filename ? <Check size={16} className="text-cyber-neonGreen"/> : <Copy size={16} />}
                    </button>
                  </div>
                  <pre className="p-4 overflow-x-auto text-xs font-mono text-gray-400 leading-relaxed">
                    <code>{content}</code>
                  </pre>
                  <div className="px-4 py-2 bg-cyber-neonBlue/5 text-cyber-neonBlue text-xs font-mono border-t border-gray-800 flex items-center gap-2">
                    <Download size={12} />
                    Full file available in file explorer: extension/{filename}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}