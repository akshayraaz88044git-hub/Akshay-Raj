export interface CommunityIssue {
  id: string;
  title: string;
  category: string;
  area: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  dateReported: string;
  dateResolved?: string;
  description: string;
}

export interface PriorityBreakdown {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface CategoryRate {
  category: string;
  rate: number;
}

export interface PriorityRate {
  priority: string;
  rate: number;
}

export interface KeyStatistics {
  totalIssues: number;
  resolvedIssues: number;
  openIssues: number;
  inProgressIssues: number;
  averageResolutionDays: number;
  priorityBreakdown: PriorityBreakdown;
}

export interface ResolutionRateInfo {
  overallRate: number; // Percentage, e.g., 78.5
  byCategory: CategoryRate[];
  byPriority: PriorityRate[];
  summaryText: string;
}

export interface AreaWiseInsight {
  areaName: string;
  issueCount: number;
  resolvedCount: number;
  primaryCategory: string;
  statusColor: 'emerald' | 'amber' | 'rose' | 'blue';
  aiInsightText: string;
}

export interface MonthlyTrend {
  month: string;
  reportedCount: number;
  resolvedCount: number;
  trendDescription: string;
}

export interface ImprovementRecommendation {
  id: string;
  title: string;
  area: string;
  priority: 'High' | 'Medium' | 'Low';
  impactScore: number; // 1-10
  effortScore: number; // 1-10
  estimatedCost: '$' | '$$' | '$$$';
  actionableSteps: string[];
  benefitDescription: string;
}

export interface AnalysisResult {
  keyStatistics: KeyStatistics;
  resolutionRate: ResolutionRateInfo;
  areaWiseInsights: AreaWiseInsight[];
  monthlyTrends: MonthlyTrend[];
  improvementRecommendations: ImprovementRecommendation[];
}
