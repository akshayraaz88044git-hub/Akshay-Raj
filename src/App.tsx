import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Sparkles, 
  RefreshCw, 
  UploadCloud, 
  TrendingUp, 
  MapPin, 
  Lightbulb, 
  FileText,
  BookOpen,
  ArrowRight,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { INITIAL_ISSUES, INITIAL_ANALYSIS } from './sampleData';
import { CommunityIssue, AnalysisResult } from './types';
import KeyFindingsPanel from './components/KeyFindingsPanel';
import MetricCards from './components/MetricCards';
import ResolutionDial from './components/ResolutionDial';
import TrendsCharts from './components/TrendsCharts';
import AreaInsights from './components/AreaInsights';
import RecommendationsPanel from './components/RecommendationsPanel';
import IssueTable from './components/IssueTable';
import DataImporter from './components/DataImporter';

export default function App() {
  const [issues, setIssues] = useState<CommunityIssue[]>(INITIAL_ISSUES);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>(INITIAL_ANALYSIS);
  
  // Interaction & UI Loading states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isImporterOpen, setIsImporterOpen] = useState(false);
  const [activeDatasetName, setActiveDatasetName] = useState("Pre-loaded Municipal Logs");
  const [showNotification, setShowNotification] = useState(false);

  // Invoke server-side Gemini analysis
  const handleAnalyzeData = async (params: { issues?: CommunityIssue[], rawText?: string }) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || errData.details || "Internal Server Error");
      }

      const analyzedResult: AnalysisResult = await response.json();
      
      setAnalysisResult(analyzedResult);
      if (params.issues) {
        setIssues(params.issues);
      }
      setActiveDatasetName("Custom Analytical Dataset");
      setIsImporterOpen(false); // Close importer on success
    } catch (err: any) {
      console.error("Analysis Failed:", err);
      setErrorMsg(err.message || String(err));
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Add issue locally (Client-Side reactivity)
  const handleAddIssue = (newIssue: CommunityIssue) => {
    const updatedIssues = [newIssue, ...issues];
    setIssues(updatedIssues);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 6000);

    // Promptly update stats locally to keep client experience snappy
    const total = updatedIssues.length;
    const resolved = updatedIssues.filter(i => i.status === 'Resolved').length;
    const progress = updatedIssues.filter(i => i.status === 'In Progress').length;
    const open = updatedIssues.filter(i => i.status === 'Open').length;

    const critical = updatedIssues.filter(i => i.priority === 'Critical').length;
    const high = updatedIssues.filter(i => i.priority === 'High').length;
    const medium = updatedIssues.filter(i => i.priority === 'Medium').length;
    const low = updatedIssues.filter(i => i.priority === 'Low').length;

    // Mutate statistics state locally
    setAnalysisResult(prev => ({
      ...prev,
      keyStatistics: {
        ...prev.keyStatistics,
        totalIssues: total,
        resolvedIssues: resolved,
        inProgressIssues: progress,
        openIssues: open,
        priorityBreakdown: { critical, high, medium, low }
      },
      resolutionRate: {
        ...prev.resolutionRate,
        overallRate: (resolved / total) * 100
      }
    }));
  };

  // Reset to static sample database
  const handleResetIssues = () => {
    setIssues(INITIAL_ISSUES);
    setAnalysisResult(INITIAL_ANALYSIS);
    setActiveDatasetName("Pre-loaded Municipal Logs");
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Dynamic Client Notification Banner */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-slate-100 dark:text-slate-900 shadow-xl flex items-center gap-3 border border-slate-800 dark:border-slate-200 text-xs font-semibold"
          >
            <Sparkles size={14} className="text-yellow-400 dark:text-yellow-600 animate-pulse" />
            <span>Complaint logged successfully! Metrics updated locally.</span>
            <button
              onClick={() => setIsImporterOpen(true)}
              className="px-2.5 py-1 rounded bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white font-bold tracking-tight transition-colors"
            >
              Run Strategic AI Analysis
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Structural Layout Wrap */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Header Block */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/60 dark:border-slate-800/60">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white shadow-md">
                <Building2 size={24} />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 uppercase">
                  Community Issue Impact Dashboard
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold tracking-wide flex items-center gap-2">
                  <span>MUNICIPAL PERFORMANCE MONITOR</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-bold">
                    {activeDatasetName} ({issues.length} Items)
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              onClick={() => setIsImporterOpen(!isImporterOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-950/60 text-xs font-bold shadow-xs transition-all"
            >
              <SlidersHorizontal size={14} /> 
              {isImporterOpen ? "Hide Data Hub" : "Import & Analyze Custom Logs"}
              {isImporterOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </header>

        {/* Dynamic Importer / Analysis Hub */}
        <AnimatePresence>
          {isImporterOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <DataImporter 
                onAnalyzeData={handleAnalyzeData}
                isAnalyzing={isAnalyzing}
                errorMsg={errorMsg}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN DASHBOARD STAGE */}
        <div className="flex flex-col gap-8">
          
          {/* Key Findings Board */}
          <section id="key-findings-board" className="w-full">
            <KeyFindingsPanel />
          </section>

          {/* Row 1: Key statistics */}
          <section id="statistics-bento" className="w-full">
            <MetricCards stats={analysisResult.keyStatistics} />
          </section>

          {/* Row 2: Resolution rate dial & Speech Bubble Analysis */}
          <section id="resolution-rate-gauge" className="w-full">
            <ResolutionDial resolutionData={analysisResult.resolutionRate} />
          </section>

          {/* Row 3: Monthly Trends & Category charts */}
          <section id="trends-charts-panel" className="w-full">
            <TrendsCharts 
              monthlyTrends={analysisResult.monthlyTrends} 
              categoryRates={analysisResult.resolutionRate.byCategory}
            />
          </section>

          {/* Row 4: Area-wise insights */}
          <section id="regional-insights" className="w-full">
            <AreaInsights insights={analysisResult.areaWiseInsights} />
          </section>

          {/* Row 5: Improvement recommendations */}
          <section id="ai-strategic-recommendations" className="w-full">
            <RecommendationsPanel recommendations={analysisResult.improvementRecommendations} />
          </section>

          {/* Row 6: Raw Dataset Table Workspace */}
          <section id="dataset-workspace" className="w-full">
            <IssueTable 
              issues={issues} 
              onAddIssue={handleAddIssue}
              onResetIssues={handleResetIssues}
            />
          </section>

        </div>

        {/* Dashboard Footer */}
        <footer className="text-center py-8 border-t border-slate-200/60 dark:border-slate-800/60 mt-8 text-[11px] font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            Community Impact Dashboard • Civic Analyst Workspace
          </div>
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200/30">
            <Sparkles size={11} className="text-yellow-500 animate-pulse" />
            AI-POWERED INSIGHTS BY GEMINI 3.5 FLASH
          </div>
        </footer>

      </div>
    </div>
  );
}
