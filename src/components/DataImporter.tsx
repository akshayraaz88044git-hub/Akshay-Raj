import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { UploadCloud, FileText, Sparkles, RefreshCw, AlertCircle, Play } from 'lucide-react';
import { CommunityIssue } from '../types';

interface DataImporterProps {
  onAnalyzeData: (params: { issues?: CommunityIssue[], rawText?: string }) => Promise<void>;
  isAnalyzing: boolean;
  errorMsg: string | null;
}

const TEMPLATES = [
  {
    name: "User Provided Ward Logs",
    desc: "Your custom dataset comprising Potholes and Water Leakage across Ward 1 & 2",
    text: `ISS-USR-01 | Ward 1 Pothole | Transportation | Ward 1 | Resolved | High | 2026-06-25 | 2026-06-27 | Major deep pothole on Main Road has been successfully asphalted and smoothed.
ISS-USR-02 | Ward 2 Water Leakage | Utilities | Ward 2 | Open | Medium | 2026-06-27 | | Active water main leakage bubbling up near Pine Boulevard walkway.`
  },
  {
    name: "Coastal Sanitation Logs",
    desc: "Vandalism and littering along tourist beach piers",
    text: `ISS-101 | Overflowing Trash Bin | Sanitation | Eastside Waterfront | Resolved | Low | 2026-06-01 | 2026-06-03 | Trash bins at beach entry 4 are full of plastics.
ISS-102 | Graffiti on seawall | Sanitation | Eastside Waterfront | Open | Low | 2026-06-12 | | Bright red graffiti tags on the marina concrete barrier.
ISS-103 | Damaged life rings | Parks & Recreation | Eastside Waterfront | In Progress | High | 2026-06-18 | | Three water safety rings on the central pier were stolen.
ISS-104 | Algae Bloom Hazard | Environment | Eastside Waterfront | Open | Medium | 2026-06-22 | | Green slime thick on harbor docks causing strong odor.`
  },
  {
    name: "Suburban Energy & Water Failures",
    desc: "Power drops and line problems in the Northside",
    text: `ISS-201 | Water Pressure Drop | Utilities | Northside Suburbs | Resolved | High | 2026-05-10 | 2026-05-11 | Low pressure during morning hours reported by 15 homes.
ISS-202 | Overgrown branch on power line | Utilities | Northside Suburbs | In Progress | Medium | 2026-05-18 | | Large oak tree limbs are sagging directly onto secondary utility wires.
ISS-203 | Broken streetlight on Pine Rd | Utilities | Northside Suburbs | Resolved | Low | 2026-05-24 | 2026-05-28 | Light near crossing is dead since Tuesday storms.
ISS-204 | Toxic Dumping in Creek | Environment | Northside Suburbs | Open | Critical | 2026-06-02 | | Yellow foam spotted on creek surface behind the chemical buffer zone.`
  },
  {
    name: "Urban Core Transit Obstructions",
    desc: "Potholes and signal failures in Downtown Core",
    text: `ISS-301 | Traffic signal failure | Transportation | Downtown Core | Resolved | Critical | 2026-04-05 | 2026-04-05 | Lights blinking red in peak hour at 4th and Broad St.
ISS-302 | Pothole near Central Station | Transportation | Downtown Core | Resolved | High | 2026-04-12 | 2026-04-15 | Huge tire-damaging hole right before the bus lane.
ISS-303 | Damaged bike rack | Parks & Recreation | Downtown Core | Open | Low | 2026-04-20 | | Bike stand at main transit hub has been bent and is unusable.
ISS-304 | Buckled sidewalk flag | Transportation | Downtown Core | In Progress | Medium | 2026-05-02 | | Tree roots have lifted the paving stone near the post office by 4 inches.`
  }
];

export default function DataImporter({ onAnalyzeData, isAnalyzing, errorMsg }: DataImporterProps) {
  const [dragActive, setDragActive] = useState(false);
  const [inputText, setInputText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [parsedIssues, setParsedIssues] = useState<CommunityIssue[] | null>(null);
  const [activeTab, setActiveTab] = useState<'text' | 'file'>('text');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const parseTextData = (text: string): CommunityIssue[] => {
    // Basic parser for pipe-separated or comma-separated logs
    const lines = text.split('\n').filter(l => l.trim() !== '');
    return lines.map((line, idx) => {
      const parts = line.split(/[|,]/).map(p => p.trim());
      
      const id = parts[0] || `ISS-EXT-${100 + idx}`;
      const title = parts[1] || "Unnamed Log Report";
      const category = parts[2] || "Transportation";
      const area = parts[3] || "Downtown Core";
      const status = (parts[4] === 'Resolved' || parts[4] === 'In Progress' || parts[4] === 'Open') ? parts[4] : 'Open';
      const priority = (parts[5] === 'Low' || parts[5] === 'Medium' || parts[5] === 'High' || parts[5] === 'Critical') ? parts[5] : 'Medium';
      const dateReported = parts[6] || new Date().toISOString().split('T')[0];
      const dateResolved = parts[7] || undefined;
      const description = parts[8] || "No detailed log description provided.";

      return {
        id,
        title,
        category,
        area,
        status,
        priority: priority as any,
        dateReported,
        dateResolved,
        description
      };
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      try {
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(content);
          if (Array.isArray(parsed)) {
            setParsedIssues(parsed);
          } else if (parsed.issues && Array.isArray(parsed.issues)) {
            setParsedIssues(parsed.issues);
          } else {
            throw new Error("JSON structure must be an array of issue logs");
          }
        } else {
          // Parse CSV or Text
          const issues = parseTextData(content);
          setParsedIssues(issues);
        }
      } catch (err: any) {
        alert(`File Parsing Failed: ${err.message || err}`);
        setFileName(null);
        setParsedIssues(null);
      }
    };
    reader.readAsText(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSelectTemplate = (templateText: string) => {
    setInputText(templateText);
    setParsedIssues(null);
    setFileName(null);
  };

  const handleRunAnalysis = async () => {
    if (fileName && parsedIssues) {
      // Analyze the parsed file issues
      await onAnalyzeData({ issues: parsedIssues });
    } else if (inputText.trim() !== '') {
      // Analyze text blocks directly
      const issues = parseTextData(inputText);
      await onAnalyzeData({ issues });
    }
  };

  return (
    <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm flex flex-col gap-5 w-full relative overflow-hidden">
      
      {/* Upper Panel Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <UploadCloud size={16} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
              Community Dataset Analysis Hub
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Analyze your own logs via CSV, JSON, or paste complaints directly
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800/60 p-0.5 rounded-lg border border-slate-200/30">
          <button
            onClick={() => { setActiveTab('text'); setFileName(null); setParsedIssues(null); }}
            className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${activeTab === 'text' ? 'bg-white dark:bg-slate-900 shadow-xs text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600'}`}
          >
            Pasted Logs / Templates
          </button>
          <button
            onClick={() => { setActiveTab('file'); setInputText(''); }}
            className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${activeTab === 'file' ? 'bg-white dark:bg-slate-900 shadow-xs text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600'}`}
          >
            File Upload (CSV/JSON)
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-700 dark:text-rose-400 text-xs rounded-xl flex items-start gap-2">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <div className="font-semibold leading-normal">{errorMsg}</div>
        </div>
      )}

      {/* Main interaction workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Interactive panel (Inputs) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {activeTab === 'text' ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Input Log Sheets (Pipe or Comma-Separated)</label>
                <span className="text-[10px] text-slate-400 italic">Format: ID | Title | Domain | Region | Status | Priority | DateReported | DateResolved | Description</span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={6}
                placeholder="Paste municipal reports here or click one of our preset templates on the right..."
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 focus:outline-none focus:border-indigo-500 text-xs text-slate-700 dark:text-slate-300 font-mono leading-relaxed resize-none"
              />
            </div>
          ) : (
            /* Drag and Drop Zone */
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[175px] ${dragActive ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10' : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 hover:bg-slate-50/30'}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <UploadCloud size={32} className="text-slate-400 mb-2 group-hover:scale-105 transition-transform" />
              {fileName ? (
                <div>
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">{fileName}</p>
                  <p className="text-[10px] text-emerald-600 font-medium bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-100">
                    ✓ Parsed {parsedIssues?.length || 0} issues successfully
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Drag and drop your dataset here, or <span className="text-indigo-600 dark:text-indigo-400 underline">browse files</span>
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium">
                    Supports .CSV, .JSON, and plain text formatted issue rows
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Panel (Templates/Assistance) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {activeTab === 'text' ? (
            <div className="flex flex-col gap-2 flex-1">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Presorted District Datasets
              </span>
              <div className="space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  {TEMPLATES.map((template, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectTemplate(template.text)}
                      className="w-full text-left p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-950/50 hover:bg-slate-50 dark:hover:bg-indigo-950/10 transition-all group flex flex-col gap-0.5"
                    >
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                        <FileText size={12} className="text-slate-400 group-hover:text-indigo-400" />
                        {template.name}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                        {template.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/40 text-xs flex flex-col justify-between h-full min-h-[175px]">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
                  Import Guidelines
                </span>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Upload files structured with headers: <span className="font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">ID, Title, Category, Area, Status, Priority, DateReported, Description</span>.
                </p>
              </div>
              <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold block mt-2">
                * Gemini parses files and automatically estimates missing fields.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Trigger Button */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 italic">
          * This triggers a server-side AI compilation with Gemini 3.5 Flash.
        </span>
        <button
          onClick={handleRunAnalysis}
          disabled={isAnalyzing || (activeTab === 'text' && inputText.trim() === '') || (activeTab === 'file' && !parsedIssues)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-600 text-white text-xs font-bold shadow-sm hover:shadow-md transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw size={14} className="animate-spin" /> Processing Municipal Intelligence...
            </>
          ) : (
            <>
              <Sparkles size={14} /> Run Strategic AI Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
}
