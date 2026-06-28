import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  Plus, 
  Download, 
  X, 
  FileText, 
  RotateCcw, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { CommunityIssue } from '../types';

interface IssueTableProps {
  issues: CommunityIssue[];
  onAddIssue: (issue: CommunityIssue) => void;
  onResetIssues: () => void;
}

export default function IssueTable({ issues, onAddIssue, onResetIssues }: IssueTableProps) {
  // Filters & Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Interactive panels
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [selectedIssueDetail, setSelectedIssueDetail] = useState<CommunityIssue | null>(null);

  // New Issue Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Utilities');
  const [newArea, setNewArea] = useState('Westside Residential');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newStatus, setNewStatus] = useState('Open');
  const [newDescription, setNewDescription] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);

  // Unique values for filter lists
  const categories = ['All', ...Array.from(new Set(issues.map(i => i.category)))];
  const areas = ['All', ...Array.from(new Set(issues.map(i => i.area)))];
  const priorities = ['All', 'Low', 'Medium', 'High', 'Critical'];
  const statuses = ['All', 'Open', 'In Progress', 'Resolved'];

  // Handle adding new issue
  const handleSubmitNewIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    const newIssue: CommunityIssue = {
      id: `ISS-${String(issues.length + 1).padStart(3, '0')}`,
      title: newTitle,
      category: newCategory,
      area: newArea,
      priority: newPriority as any,
      status: newStatus as any,
      dateReported: newDate,
      dateResolved: newStatus === 'Resolved' ? newDate : undefined,
      description: newDescription
    };

    onAddIssue(newIssue);
    
    // Reset Form
    setNewTitle('');
    setNewDescription('');
    setNewStatus('Open');
    setIsCreatorOpen(false);
  };

  // Filter Issues
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = 
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || issue.category === selectedCategory;
    const matchesArea = selectedArea === 'All' || issue.area === selectedArea;
    const matchesPriority = selectedPriority === 'All' || issue.priority === selectedPriority;
    const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesArea && matchesPriority && matchesStatus;
  });

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Issue ID', 'Title', 'Category', 'Area', 'Status', 'Priority', 'Date Reported', 'Date Resolved', 'Description'];
    const rows = filteredIssues.map(issue => [
      issue.id,
      `"${issue.title.replace(/"/g, '""')}"`,
      issue.category,
      issue.area,
      issue.status,
      issue.priority,
      issue.dateReported,
      issue.dateResolved || 'N/A',
      `"${issue.description.replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `community_issue_impact_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Stylings
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400 border-rose-200/50';
      case 'High':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 border-amber-200/50';
      case 'Medium':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 border-blue-200/50';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400 border-slate-200/50';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-100 dark:border-emerald-950/40';
      case 'In Progress':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-100 dark:border-amber-950/40';
      default:
        return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border-indigo-100 dark:border-indigo-950/40';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle size={12} className="text-emerald-500" />;
      case 'In Progress':
        return <Clock size={12} className="text-amber-500" />;
      default:
        return <AlertCircle size={12} className="text-indigo-500" />;
    }
  };

  return (
    <div className="w-full border border-slate-200/60 dark:border-slate-800/60 rounded-2xl bg-white dark:bg-slate-900/40 shadow-sm overflow-hidden flex flex-col">
      
      {/* Header controls */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800/60 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <FileText size={16} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight">
                Community Issue Logs Workspace
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Showing {filteredIssues.length} of {issues.length} total logged complaints
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsCreatorOpen(!isCreatorOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Plus size={14} /> Log Community Issue
            </button>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/40 text-xs font-semibold hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              onClick={onResetIssues}
              title="Reset dataset to initial logs"
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 border border-slate-200/40 dark:border-slate-700/40 transition-colors"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Search and Filters panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mt-2">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
            <input
              type="text"
              placeholder="Search by keyword, ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 focus:outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-200 font-medium"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden lg:inline mr-1">Sector:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium focus:outline-none"
            >
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat === 'All' ? 'All Sectors' : cat}</option>
              ))}
            </select>
          </div>

          {/* Area Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden lg:inline mr-1">Area:</span>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium focus:outline-none"
            >
              {areas.map((ar, idx) => (
                <option key={idx} value={ar}>{ar === 'All' ? 'All Regions' : ar}</option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden lg:inline mr-1">Priority:</span>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium focus:outline-none"
            >
              {priorities.map((pr, idx) => (
                <option key={idx} value={pr}>{pr === 'All' ? 'All Priorities' : `${pr} Priority`}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden lg:inline mr-1">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-medium focus:outline-none"
            >
              {statuses.map((st, idx) => (
                <option key={idx} value={st}>{st === 'All' ? 'All Statuses' : st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Creator Panel (Collapsible) */}
      <AnimatePresence>
        {isCreatorOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-b border-slate-100 dark:border-slate-800/60 overflow-hidden bg-slate-50/60 dark:bg-slate-950/20"
          >
            <form onSubmit={handleSubmitNewIssue} className="p-5 flex flex-col gap-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <Plus size={14} /> Record Citizen Complaint Log
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Issue Title / Summary</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Buckled paving stone on park entrance"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="py-1.5 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Sector Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  >
                    <option value="Utilities">Utilities</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Parks & Recreation">Parks & Recreation</option>
                    <option value="Environment">Environment</option>
                    <option value="Housing">Housing</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Target Neighborhood</label>
                  <select
                    value={newArea}
                    onChange={(e) => setNewArea(e.target.value)}
                    className="py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  >
                    <option value="Westside Residential">Westside Residential</option>
                    <option value="Downtown Core">Downtown Core</option>
                    <option value="Northside Suburbs">Northside Suburbs</option>
                    <option value="Eastside Waterfront">Eastside Waterfront</option>
                    <option value="Industrial Sector">Industrial Sector</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Initial Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Urgency Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    className="py-1.5 px-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Date Logged</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="py-1.5 px-3 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200"
                  />
                </div>

                <div className="flex items-end gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsCreatorOpen(false)}
                    className="py-1.5 px-3.5 rounded-lg border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-1.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                  >
                    Submit Report
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Detailed Description</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Provide precise details of the complaint, location specs, and safety/comfort concerns."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="p-3 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-200 leading-relaxed"
                />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Issues Table Container */}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-900/50 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800/40">
              <th className="py-3 px-5">ID</th>
              <th className="py-3 px-4">Summary</th>
              <th className="py-3 px-4">Domain</th>
              <th className="py-3 px-4">District Region</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Logged At</th>
              <th className="py-3 px-5 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
            {filteredIssues.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-xs text-slate-400 font-medium">
                  No community issues match the active filter configurations.
                </td>
              </tr>
            ) : (
              filteredIssues.map((issue) => (
                <tr 
                  key={issue.id}
                  onClick={() => setSelectedIssueDetail(issue)}
                  className="group hover:bg-slate-50/60 dark:hover:bg-slate-900/30 cursor-pointer transition-colors text-xs text-slate-600 dark:text-slate-300 font-medium"
                >
                  <td className="py-3.5 px-5 font-bold text-slate-800 dark:text-slate-200 font-mono">
                    {issue.id}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-100 max-w-xs truncate">
                    {issue.title}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {issue.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                    {issue.area}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(issue.status)}`}>
                      {getStatusIcon(issue.status)}
                      {issue.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityStyle(issue.priority)}`}>
                      {issue.priority}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 dark:text-slate-500 font-mono">
                    {issue.dateReported}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button className="p-1 rounded bg-slate-50 dark:bg-slate-900 text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 border border-slate-200/30 dark:border-slate-800 transition-colors">
                      <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Flyout Side Sheet for Detailed inspector */}
      <AnimatePresence>
        {selectedIssueDetail && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
            {/* Backdrop click closer */}
            <div className="flex-1" onClick={() => setSelectedIssueDetail(null)} />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md h-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-400">{selectedIssueDetail.id}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusStyle(selectedIssueDetail.status)}`}>
                      {getStatusIcon(selectedIssueDetail.status)}
                      {selectedIssueDetail.status}
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedIssueDetail(null)}
                    className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-5">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Sector Domain</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-200/20">
                      {selectedIssueDetail.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">
                      {selectedIssueDetail.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-3 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">District Region</span>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">📍 {selectedIssueDetail.area}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Urgency Level</span>
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityStyle(selectedIssueDetail.priority)}`}>
                        {selectedIssueDetail.priority}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Logged Timestamps</span>
                    <div className="space-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                      <div className="flex justify-between">
                        <span>Reported Date:</span>
                        <span className="font-mono">{selectedIssueDetail.dateReported}</span>
                      </div>
                      {selectedIssueDetail.dateResolved && (
                        <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                          <span>Resolved Date:</span>
                          <span className="font-mono">{selectedIssueDetail.dateResolved}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Detailed Description</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/40">
                      {selectedIssueDetail.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedIssueDetail(null)}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
