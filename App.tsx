
import React, { useState, useCallback, useMemo } from 'react';
import { 
  CiCdPlatform, 
  AiModel, 
  DeploymentStrategy, 
  CloudProvider, 
  SecurityScanType, 
  PipelineConfig, 
  GenerationResult 
} from './types';
import { geminiService } from './services/geminiService';

// Icons
const SparklesIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const ShieldIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const ChartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const App: React.FC = () => {
  const [platform, setPlatform] = useState<CiCdPlatform>(CiCdPlatform.GitHubActions);
  const [model, setModel] = useState<AiModel>(AiModel.Flash);
  const [description, setDescription] = useState('Build a React application using npm, run unit tests, and deploy to Vercel production on every push to main branch.');
  const [strategy, setStrategy] = useState<DeploymentStrategy>(DeploymentStrategy.RollingUpdate);
  const [provider, setProvider] = useState<CloudProvider>(CloudProvider.Vercel);
  const [scans, setScans] = useState<SecurityScanType[]>([SecurityScanType.SAST]);
  const [costOpt, setCostOpt] = useState(true);
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const config: PipelineConfig = { platform, description, model, strategy, provider, scans, costOptimization: costOpt };
      const data = await geminiService.generatePipeline(config);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleScan = (scan: SecurityScanType) => {
    setScans(prev => prev.includes(scan) ? prev.filter(s => s !== scan) : [...prev, scan]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-50 glass-panel shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              Pipeline Architect
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs font-medium px-2 py-1 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
               ENTERPRISE EDITION
             </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Controls */}
        <section className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-2xl shadow-xl space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">CI/CD Platform</label>
              <select 
                value={platform} 
                onChange={(e) => setPlatform(e.target.value as CiCdPlatform)}
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              >
                {Object.values(CiCdPlatform).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">AI Architect Model</label>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setModel(AiModel.Flash)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${model === AiModel.Flash ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'}`}
                >
                  Flash (Fast)
                </button>
                <button 
                  onClick={() => setModel(AiModel.Pro)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${model === AiModel.Pro ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'}`}
                >
                  Pro (Smart)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Cloud Provider</label>
              <select 
                value={provider} 
                onChange={(e) => setProvider(e.target.value as CloudProvider)}
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              >
                {Object.values(CloudProvider).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Deployment Strategy</label>
              <select 
                value={strategy} 
                onChange={(e) => setStrategy(e.target.value as DeploymentStrategy)}
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              >
                {Object.values(DeploymentStrategy).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Security Hardening</label>
              <div className="flex flex-wrap gap-2">
                {Object.values(SecurityScanType).map(scan => (
                  <button 
                    key={scan}
                    onClick={() => toggleScan(scan)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${scans.includes(scan) ? 'bg-emerald-100 border-emerald-500 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300' : 'border-slate-300 dark:border-slate-700 text-slate-500'}`}
                  >
                    {scan}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-slate-200 dark:border-slate-800">
               <div className="flex items-center gap-2">
                 <ChartIcon className="h-5 w-5 text-indigo-500" />
                 <span className="text-sm font-medium">FinOps Optimization</span>
               </div>
               <input 
                type="checkbox" 
                checked={costOpt} 
                onChange={e => setCostOpt(e.target.checked)}
                className="w-5 h-5 accent-indigo-600 cursor-pointer"
               />
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <SparklesIcon className="h-5 w-5" />
                  Architect Pipeline
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right Column: Output */}
        <section className="lg:col-span-8 flex flex-col gap-6 min-h-0">
          <div className="glass-panel p-6 rounded-2xl shadow-xl flex-grow flex flex-col min-h-0">
             <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Pipeline Specification</h2>
                <div className="text-xs text-slate-500 dark:text-slate-400">Generated in real-time by AI</div>
             </div>

             <textarea 
               value={description}
               onChange={e => setDescription(e.target.value)}
               placeholder="Describe your build and deployment process..."
               className="w-full h-24 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none mb-6"
             />

             <div className="flex-1 flex flex-col min-h-0">
               <div className="bg-slate-900 text-slate-300 rounded-xl overflow-hidden flex flex-col flex-1 shadow-inner relative">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-800 text-xs font-mono uppercase tracking-wider text-slate-400">
                    <span>{platform} Config</span>
                    <button className="hover:text-white transition-colors">Copy Code</button>
                  </div>
                  <div className="p-4 overflow-auto flex-1 whitespace-pre font-mono text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
                    {isLoading ? (
                      <div className="h-full flex flex-col items-center justify-center text-slate-500 animate-pulse">
                         <SparklesIcon className="h-12 w-12 mb-4 opacity-20" />
                         <span>Consulting the AI Architect...</span>
                      </div>
                    ) : result ? (
                      <code className="text-indigo-300">{result.config}</code>
                    ) : error ? (
                      <div className="text-rose-400 p-4 bg-rose-950/20 rounded-lg border border-rose-900/50">
                        Error: {error}
                      </div>
                    ) : (
                      <div className="text-slate-600 h-full flex items-center justify-center text-center">
                        <p>Customize your requirements on the left and hit "Architect Pipeline" to generate a secure, production-grade configuration.</p>
                      </div>
                    )}
                  </div>
               </div>
             </div>
          </div>

          {result && !isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-panel p-5 rounded-2xl shadow-lg border-l-4 border-l-emerald-500">
                <div className="flex items-center gap-2 mb-3 text-emerald-600 dark:text-emerald-400">
                  <ShieldIcon className="h-5 w-5" />
                  <h3 className="font-bold text-sm">Security Audit</h3>
                </div>
                <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400">
                  {result.securityInsights.map((insight, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-500">•</span>
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel p-5 rounded-2xl shadow-lg border-l-4 border-l-amber-500">
                <div className="flex items-center gap-2 mb-3 text-amber-600 dark:text-amber-400">
                  <ChartIcon className="h-5 w-5" />
                  <h3 className="font-bold text-sm">FinOps Analysis</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {result.costAnalysis}
                </p>
              </div>

              <div className="glass-panel p-5 rounded-2xl shadow-lg border-l-4 border-l-indigo-500">
                <div className="flex items-center gap-2 mb-3 text-indigo-600 dark:text-indigo-400">
                  <SparklesIcon className="h-5 w-5" />
                  <h3 className="font-bold text-sm">Compliance</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {result.complianceReport}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="py-6 border-t border-slate-200 dark:border-slate-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-xs">
          <p>© 2025 Citibank Demo Business Inc. Core Engineering - Strategic AI Infrastructure Division</p>
          <div className="mt-2 flex items-center justify-center gap-4">
             <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> System Operational</span>
             <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> Gemini AI Connected</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
