export interface AnalysisResult {
  score: number;
  level: 'LOW' | 'MEDIUM' | 'HIGH';
  tags: string[];
  suggestion: string;
}

export type TabView = 'overview' | 'backend' | 'extension' | 'demo';

export interface FileContent {
  name: string;
  language: string;
  content: string;
}