/**
 * Confidence Scoring Module
 * Calculates confidence score based on behavioral metrics
 */

import { VideoMetrics, AudioMetrics } from "../behavior-analysis/types";
import { ConfidenceScore, NervousnessIndicator } from "./types";

export class ConfidenceScorer {
  /**
   * Calculate overall confidence score
   */
  calculateConfidenceScore(
    videoMetrics: VideoMetrics[],
    audioMetrics: AudioMetrics[]
  ): ConfidenceScore {
    const breakdown = {
      eyeContact: this.calculateEyeContactScore(videoMetrics),
      voiceStability: this.calculateVoiceStabilityScore(audioMetrics),
      bodyLanguage: this.calculateBodyLanguageScore(videoMetrics),
      facialExpression: this.calculateFacialExpressionScore(videoMetrics),
    };

    // Weighted average
    const score = Math.round(
      breakdown.eyeContact * 0.3 +
        breakdown.voiceStability * 0.3 +
        breakdown.bodyLanguage * 0.2 +
        breakdown.facialExpression * 0.2
    );

    return {
      score,
      level: this.getConfidenceLevel(score),
      breakdown,
    };
  }

  /**
   * Calculate nervousness indicator
   */
  calculateNervousness(
    videoMetrics: VideoMetrics[],
    audioMetrics: AudioMetrics[]
  ): NervousnessIndicator {
    const totalFillerWords = audioMetrics.reduce(
      (sum, m) => sum + m.fillerWordCount,
      0
    );

    const avgSpeakingPace =
      audioMetrics.reduce((sum, m) => sum + m.speakingPace, 0) /
      audioMetrics.length;

    const avgHeadMovement =
      videoMetrics.reduce((sum, m) => sum + (100 - m.headMovementScore), 0) /
      videoMetrics.length;

    const avgNervousness =
      videoMetrics.reduce((sum, m) => sum + m.emotionDetection.nervousness, 0) /
      videoMetrics.length;

    // Calculate nervousness score (higher = more nervous)
    let nervousnessScore = 0;
    nervousnessScore += Math.min(totalFillerWords * 3, 30); // Max 30 points for filler words
    nervousnessScore += avgNervousness * 40; // Max 40 points from emotion
    nervousnessScore += avgHeadMovement * 0.3; // Max 30 points from movement

    nervousnessScore = Math.min(100, nervousnessScore);

    return {
      level: this.getNervousnessLevel(nervousnessScore),
      score: Math.round(nervousnessScore),
      indicators: {
        fillerWords: totalFillerWords,
        speakingPace: this.getSpeakingPaceLevel(avgSpeakingPace),
        headMovement: this.getHeadMovementLevel(avgHeadMovement),
        facialTension: Math.round(avgNervousness * 100),
      },
    };
  }

  /**
   * Calculate eye contact score
   */
  private calculateEyeContactScore(metrics: VideoMetrics[]): number {
    if (metrics.length === 0) return 0;

    const avgEyeContact =
      metrics.reduce((sum, m) => sum + m.eyeContactScore, 0) / metrics.length;

    return Math.round(avgEyeContact);
  }

  /**
   * Calculate voice stability score
   */
  private calculateVoiceStabilityScore(metrics: AudioMetrics[]): number {
    if (metrics.length === 0) return 0;

    const avgToneStability =
      metrics.reduce((sum, m) => sum + m.toneStability, 0) / metrics.length;

    const avgVolume =
      metrics.reduce((sum, m) => sum + m.volumeLevel, 0) / metrics.length;

    // Combine tone stability and volume
    const score = avgToneStability * 0.7 + (avgVolume / 100) * 30;

    return Math.round(Math.min(100, score));
  }

  /**
   * Calculate body language score
   */
  private calculateBodyLanguageScore(metrics: VideoMetrics[]): number {
    if (metrics.length === 0) return 0;

    const avgHeadStability =
      metrics.reduce((sum, m) => sum + m.headMovementScore, 0) /
      metrics.length;

    const avgFacingCamera =
      metrics.filter((m) => m.facingCamera).length / metrics.length;

    const score = avgHeadStability * 0.6 + avgFacingCamera * 40;

    return Math.round(Math.min(100, score));
  }

  /**
   * Calculate facial expression score
   */
  private calculateFacialExpressionScore(metrics: VideoMetrics[]): number {
    if (metrics.length === 0) return 0;

    const avgConfidence =
      metrics.reduce((sum, m) => sum + m.emotionDetection.confidence, 0) /
      metrics.length;

    const avgHappiness =
      metrics.reduce((sum, m) => sum + m.emotionDetection.happiness, 0) /
      metrics.length;

    const avgSmileFreq =
      metrics.reduce((sum, m) => sum + m.smileFrequency, 0) / metrics.length;

    const score = avgConfidence * 50 + avgHappiness * 30 + avgSmileFreq * 5;

    return Math.round(Math.min(100, score * 100));
  }

  /**
   * Get confidence level from score
   */
  private getConfidenceLevel(
    score: number
  ): "low" | "medium" | "high" | "excellent" {
    if (score >= 85) return "excellent";
    if (score >= 70) return "high";
    if (score >= 50) return "medium";
    return "low";
  }

  /**
   * Get nervousness level from score
   */
  private getNervousnessLevel(score: number): "low" | "medium" | "high" {
    if (score >= 60) return "high";
    if (score >= 30) return "medium";
    return "low";
  }

  /**
   * Get speaking pace level
   */
  private getSpeakingPaceLevel(
    pace: number
  ): "too_slow" | "optimal" | "too_fast" {
    if (pace < 120) return "too_slow";
    if (pace > 160) return "too_fast";
    return "optimal";
  }

  /**
   * Get head movement level
   */
  private getHeadMovementLevel(
    movement: number
  ): "stable" | "moderate" | "restless" {
    if (movement < 20) return "stable";
    if (movement < 40) return "moderate";
    return "restless";
  }
}

// Export singleton instance
export const confidenceScorer = new ConfidenceScorer();
