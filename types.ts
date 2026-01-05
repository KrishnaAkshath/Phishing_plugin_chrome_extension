
export enum ThreatLevel {
  SAFE = 'SAFE',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface PhishingAnalysis {
  url: string;
  threatLevel: ThreatLevel;
  confidence: number;
  indicators: string[];
  explanation: string;
  timestamp: string;
  recommendation: string;
}

export interface ScanHistory {
  id: string;
  analysis: PhishingAnalysis;
}
