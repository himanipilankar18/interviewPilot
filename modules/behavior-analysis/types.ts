/**
 * Behavior Analysis Types
 */

export interface VideoMetrics {
  eyeContactScore: number; // 0-100
  smileFrequency: number; // smiles per minute
  headMovementScore: number; // 0-100 (lower is more stable)
  emotionDetection: {
    confidence: number; // 0-1
    happiness: number; // 0-1
    neutral: number; // 0-1
    nervousness: number; // 0-1
  };
  facingCamera: boolean;
  timestamp: number;
}

export interface AudioMetrics {
  speakingPace: number; // words per minute
  pauseFrequency: number; // pauses per minute
  fillerWordCount: number; // total filler words detected
  fillerWords: string[]; // array of detected filler words
  volumeLevel: number; // 0-100
  toneStability: number; // 0-100 (higher is more stable)
  pitch: number; // average pitch in Hz
  timestamp: number;
}

export interface CommunicationMetrics {
  answerStructure: "poor" | "fair" | "good" | "excellent";
  clarity: number; // 0-100
  usesExamples: boolean;
  usesSTARMethod: boolean; // Situation, Task, Action, Result
  wordCount: number;
  averageSentenceLength: number;
  vocabularyComplexity: number; // 0-100
}

export interface BehaviorAnalysisResult {
  video: VideoMetrics;
  audio: AudioMetrics;
  communication: CommunicationMetrics;
  timestamp: Date;
  duration: number; // seconds
}

export interface AggregatedBehaviorMetrics {
  averageEyeContact: number;
  averageConfidence: number;
  averageSpeakingPace: number;
  totalFillerWords: number;
  nervousnessLevel: "low" | "medium" | "high";
  overallEngagement: number; // 0-100
}
