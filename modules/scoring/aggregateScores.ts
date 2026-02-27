/**
 * Aggregate Scoring Module
 * Combines all metrics into overall interview score
 */

import { VideoMetrics, AudioMetrics, CommunicationMetrics } from "../behavior-analysis/types";
import { OverallInterviewScore, CommunicationScore, EngagementScore } from "./types";
import { confidenceScorer } from "./confidenceScoring";

export class AggregateScorer {
  /**
   * Calculate overall interview performance score
   */
  calculateOverallScore(
    videoMetrics: VideoMetrics[],
    audioMetrics: AudioMetrics[],
    communicationMetrics: CommunicationMetrics[]
  ): OverallInterviewScore {
    // Calculate individual scores
    const confidence = confidenceScorer.calculateConfidenceScore(
      videoMetrics,
      audioMetrics
    );

    const communication = this.calculateCommunicationScore(communicationMetrics);
    const engagement = this.calculateEngagementScore(videoMetrics, audioMetrics);
    const nervousness = confidenceScorer.calculateNervousness(
      videoMetrics,
      audioMetrics
    );

    // Calculate weighted total score
    const totalScore = Math.round(
      confidence.score * 0.35 +
        communication.score * 0.35 +
        engagement.score * 0.20 +
        (100 - nervousness.score) * 0.10
    );

    return {
      totalScore,
      grade: this.calculateGrade(totalScore),
      confidence,
      communication,
      engagement,
      nervousness,
      summary: this.generateSummary(totalScore, confidence, communication, engagement, nervousness),
      timestamp: new Date(),
    };
  }

  /**
   * Calculate communication score
   */
  private calculateCommunicationScore(
    metrics: CommunicationMetrics[]
  ): CommunicationScore {
    if (metrics.length === 0) {
      return {
        score: 0,
        level: "poor",
        breakdown: { clarity: 0, structure: 0, vocabulary: 0, examples: 0 },
      };
    }

    // Average metrics across all responses
    const avgClarity =
      metrics.reduce((sum, m) => sum + m.clarity, 0) / metrics.length;

    const structureScore = this.structureToScore(
      this.getMostCommonStructure(metrics)
    );

    const avgVocabulary =
      metrics.reduce((sum, m) => sum + m.vocabularyComplexity, 0) /
      metrics.length;

    const examplesUsed =
      metrics.filter((m) => m.usesExamples).length / metrics.length;

    const breakdown = {
      clarity: Math.round(avgClarity),
      structure: structureScore,
      vocabulary: Math.round(avgVocabulary),
      examples: Math.round(examplesUsed * 100),
    };

    const score = Math.round(
      breakdown.clarity * 0.3 +
        breakdown.structure * 0.3 +
        breakdown.vocabulary * 0.2 +
        breakdown.examples * 0.2
    );

    return {
      score,
      level: this.getCommunicationLevel(score),
      breakdown,
    };
  }

  /**
   * Calculate engagement score
   */
  private calculateEngagementScore(
    videoMetrics: VideoMetrics[],
    audioMetrics: AudioMetrics[]
  ): EngagementScore {
    if (videoMetrics.length === 0 || audioMetrics.length === 0) {
      return {
        score: 0,
        level: "low",
        breakdown: { enthusiasm: 0, attentiveness: 0, responsiveness: 0 },
      };
    }

    // Calculate enthusiasm from facial expressions and voice
    const avgHappiness =
      videoMetrics.reduce((sum, m) => sum + m.emotionDetection.happiness, 0) /
      videoMetrics.length;
    const avgSmiles =
      videoMetrics.reduce((sum, m) => sum + m.smileFrequency, 0) /
      videoMetrics.length;
    const enthusiasm = Math.round((avgHappiness * 70 + avgSmiles * 10) * 100);

    // Calculate attentiveness from eye contact and body language
    const avgEyeContact =
      videoMetrics.reduce((sum, m) => sum + m.eyeContactScore, 0) /
      videoMetrics.length;
    const avgFacingCamera =
      videoMetrics.filter((m) => m.facingCamera).length / videoMetrics.length;
    const attentiveness = Math.round(
      avgEyeContact * 0.7 + avgFacingCamera * 30
    );

    // Calculate responsiveness from speaking patterns
    const avgPace =
      audioMetrics.reduce((sum, m) => sum + m.speakingPace, 0) /
      audioMetrics.length;
    const paceScore = this.speakingPaceToScore(avgPace);
    const responsiveness = paceScore;

    const breakdown = {
      enthusiasm: Math.min(100, enthusiasm),
      attentiveness: Math.min(100, attentiveness),
      responsiveness,
    };

    const score = Math.round(
      breakdown.enthusiasm * 0.3 +
        breakdown.attentiveness * 0.4 +
        breakdown.responsiveness * 0.3
    );

    return {
      score,
      level: this.getEngagementLevel(score),
      breakdown,
    };
  }

  /**
   * Calculate grade from total score
   */
  private calculateGrade(
    score: number
  ): "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F" {
    if (score >= 95) return "A+";
    if (score >= 90) return "A";
    if (score >= 85) return "B+";
    if (score >= 80) return "B";
    if (score >= 75) return "C+";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
  }

  /**
   * Generate summary text
   */
  private generateSummary(
    totalScore: number,
    confidence: any,
    communication: any,
    engagement: any,
    nervousness: any
  ): string {
    const grade = this.calculateGrade(totalScore);

    let summary = `Overall Interview Performance: ${grade} (${totalScore}/100). `;

    // Confidence summary
    if (confidence.score >= 70) {
      summary += "You demonstrated strong confidence throughout the interview. ";
    } else if (confidence.score >= 50) {
      summary += "Your confidence level was moderate, with room for improvement. ";
    } else {
      summary += "Work on building confidence through practice and preparation. ";
    }

    // Communication summary
    if (communication.score >= 70) {
      summary += "Your communication was clear and well-structured. ";
    } else {
      summary += "Focus on improving answer structure and clarity. ";
    }

    // Engagement summary
    if (engagement.score >= 70) {
      summary += "You showed good engagement and enthusiasm.";
    } else {
      summary += "Try to show more engagement and energy in your responses.";
    }

    return summary;
  }

  /**
   * Convert structure rating to score
   */
  private structureToScore(
    structure: "poor" | "fair" | "good" | "excellent"
  ): number {
    const scores = { poor: 40, fair: 60, good: 80, excellent: 95 };
    return scores[structure];
  }

  /**
   * Get most common structure level
   */
  private getMostCommonStructure(
    metrics: CommunicationMetrics[]
  ): "poor" | "fair" | "good" | "excellent" {
    const counts = { poor: 0, fair: 0, good: 0, excellent: 0 };
    metrics.forEach((m) => counts[m.answerStructure]++);

    return Object.entries(counts).reduce((a, b) => (b[1] > a[1] ? b : a))[0] as
      | "poor"
      | "fair"
      | "good"
      | "excellent";
  }

  /**
   * Convert speaking pace to score
   */
  private speakingPaceToScore(pace: number): number {
    // Optimal pace: 120-160 words per minute
    if (pace >= 120 && pace <= 160) return 90;
    if (pace >= 100 && pace < 120) return 70;
    if (pace >= 160 && pace < 180) return 70;
    if (pace < 100) return 50;
    return 40; // Too fast (>180)
  }

  /**
   * Get communication level from score
   */
  private getCommunicationLevel(
    score: number
  ): "poor" | "fair" | "good" | "excellent" {
    if (score >= 85) return "excellent";
    if (score >= 70) return "good";
    if (score >= 50) return "fair";
    return "poor";
  }

  /**
   * Get engagement level from score
   */
  private getEngagementLevel(
    score: number
  ): "low" | "medium" | "high" | "very_high" {
    if (score >= 85) return "very_high";
    if (score >= 70) return "high";
    if (score >= 50) return "medium";
    return "low";
  }
}

// Export singleton instance
export const aggregateScorer = new AggregateScorer();
