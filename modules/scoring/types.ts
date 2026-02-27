/**
 * Scoring Types
 */

export interface ConfidenceScore {
  score: number; // 0-100
  level: "low" | "medium" | "high" | "excellent";
  breakdown: {
    eyeContact: number; // 0-100
    voiceStability: number; // 0-100
    bodyLanguage: number; // 0-100
    facialExpression: number; // 0-100
  };
}

export interface CommunicationScore {
  score: number; // 0-100
  level: "poor" | "fair" | "good" | "excellent";
  breakdown: {
    clarity: number; // 0-100
    structure: number; // 0-100
    vocabulary: number; // 0-100
    examples: number; // 0-100
  };
}

export interface EngagementScore {
  score: number; // 0-100
  level: "low" | "medium" | "high" | "very_high";
  breakdown: {
    enthusiasm: number; // 0-100
    attentiveness: number; // 0-100
    responsiveness: number; // 0-100
  };
}

export interface NervousnessIndicator {
  level: "low" | "medium" | "high";
  score: number; // 0-100 (higher = more nervous)
  indicators: {
    fillerWords: number;
    speakingPace: "too_slow" | "optimal" | "too_fast";
    headMovement: "stable" | "moderate" | "restless";
    facialTension: number; // 0-100
  };
}

export interface OverallInterviewScore {
  totalScore: number; // 0-100
  grade: "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F";
  confidence: ConfidenceScore;
  communication: CommunicationScore;
  engagement: EngagementScore;
  nervousness: NervousnessIndicator;
  summary: string;
  timestamp: Date;
}
