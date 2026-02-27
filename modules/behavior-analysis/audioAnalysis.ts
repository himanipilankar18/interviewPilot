/**
 * Audio Analysis Module
 * Analyzes voice confidence, speaking pace, filler words, and tone
 * 
 * IMPLEMENTATION NOTE:
 * This uses Web Audio API for basic analysis.
 * For advanced features, integrate speech analysis libraries.
 */

import { AudioMetrics } from "./types";

export class AudioAnalyzer {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private readonly FILLER_WORDS = [
    "um",
    "uh",
    "like",
    "you know",
    "so",
    "actually",
    "basically",
    "literally",
    "right",
    "kind of",
    "sort of",
  ];

  /**
   * Initialize audio analysis
   */
  async initialize(stream: MediaStream): Promise<void> {
    this.audioContext = new AudioContext();
    const source = this.audioContext.createMediaStreamSource(stream);
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 2048;
    source.connect(this.analyser);
  }

  /**
   * Analyze audio for voice metrics
   */
  async analyzeAudio(transcript: string): Promise<AudioMetrics> {
    const metrics: AudioMetrics = {
      speakingPace: this.calculateSpeakingPace(transcript),
      pauseFrequency: this.calculatePauseFrequency(transcript),
      fillerWordCount: this.detectFillerWords(transcript).length,
      fillerWords: this.detectFillerWords(transcript),
      volumeLevel: await this.getVolumeLevel(),
      toneStability: await this.analyzeToneStability(),
      pitch: await this.analyzePitch(),
      timestamp: Date.now(),
    };

    return metrics;
  }

  /**
   * Calculate speaking pace (words per minute)
   */
  private calculateSpeakingPace(transcript: string, duration: number = 60): number {
    const words = transcript.trim().split(/\s+/).filter((w) => w.length > 0);
    const wordsPerMinute = (words.length / duration) * 60;
    return Math.round(wordsPerMinute);
  }

  /**
   * Calculate pause frequency
   * Identifies long pauses in speech
   */
  private calculatePauseFrequency(transcript: string): number {
    // Simple heuristic: count periods and commas as pauses
    const pauseIndicators = (transcript.match(/[.,;]/g) || []).length;
    return pauseIndicators;
  }

  /**
   * Detect filler words in transcript
   */
  private detectFillerWords(transcript: string): string[] {
    const lowerTranscript = transcript.toLowerCase();
    const detectedFillers: string[] = [];

    this.FILLER_WORDS.forEach((filler) => {
      const regex = new RegExp(`\\b${filler}\\b`, "gi");
      const matches = lowerTranscript.match(regex);
      if (matches) {
        detectedFillers.push(...matches);
      }
    });

    return detectedFillers;
  }

  /**
   * Get current volume level using Web Audio API
   */
  private async getVolumeLevel(): Promise<number> {
    if (!this.analyser) return 50; // Default

    const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(dataArray);

    // Calculate average volume
    const sum = dataArray.reduce((acc, val) => acc + val, 0);
    const average = sum / dataArray.length;

    // Normalize to 0-100
    return Math.round((average / 255) * 100);
  }

  /**
   * Analyze tone stability
   * Higher score = more stable, confident tone
   */
  private async analyzeToneStability(): Promise<number> {
    if (!this.analyser) return 70; // Default

    // TODO: Implement actual tone stability analysis
    // This would track pitch variance over time
    // Lower variance = more stable tone

    // Mock: Return value between 60-90
    return 60 + Math.random() * 30;
  }

  /**
   * Analyze average pitch
   */
  private async analyzePitch(): Promise<number> {
    if (!this.analyser) return 150; // Default Hz

    // TODO: Implement pitch detection algorithm
    // Use autocorrelation or FFT to detect fundamental frequency

    // Mock: Return average speaking pitch
    return 120 + Math.random() * 80; // 120-200 Hz range
  }

  /**
   * Calculate confidence score from audio metrics
   */
  calculateConfidenceScore(metrics: AudioMetrics): number {
    let score = 100;

    // Penalize for too slow or too fast speaking
    if (metrics.speakingPace < 120 || metrics.speakingPace > 160) {
      score -= 10;
    }

    // Penalize for filler words (each filler word reduces score)
    score -= Math.min(metrics.fillerWordCount * 2, 30);

    // Penalize for low volume (might indicate lack of confidence)
    if (metrics.volumeLevel < 40) {
      score -= 15;
    }

    // Bonus for tone stability
    score += (metrics.toneStability - 70) * 0.3;

    return Math.max(0, Math.min(100, Math.round(score)));
  }

  /**
   * Aggregate audio metrics over multiple samples
   */
  aggregateMetrics(metrics: AudioMetrics[]): {
    averageSpeakingPace: number;
    totalFillerWords: number;
    averageVolume: number;
    averageToneStability: number;
  } {
    if (metrics.length === 0) {
      return {
        averageSpeakingPace: 0,
        totalFillerWords: 0,
        averageVolume: 0,
        averageToneStability: 0,
      };
    }

    const sum = metrics.reduce(
      (acc, m) => ({
        pace: acc.pace + m.speakingPace,
        fillers: acc.fillers + m.fillerWordCount,
        volume: acc.volume + m.volumeLevel,
        tone: acc.tone + m.toneStability,
      }),
      { pace: 0, fillers: 0, volume: 0, tone: 0 }
    );

    return {
      averageSpeakingPace: Math.round(sum.pace / metrics.length),
      totalFillerWords: sum.fillers,
      averageVolume: Math.round(sum.volume / metrics.length),
      averageToneStability: Math.round(sum.tone / metrics.length),
    };
  }

  /**
   * Cleanup resources
   */
  cleanup(): void {
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.analyser = null;
  }
}

// Export singleton instance
export const audioAnalyzer = new AudioAnalyzer();

/**
 * PRODUCTION ENHANCEMENTS:
 * 
 * 1. Advanced Pitch Detection:
 *    - Implement autocorrelation algorithm
 *    - Or use libraries like: npm install pitchfinder
 * 
 * 2. Voice Activity Detection (VAD):
 *    - Detect when user is speaking vs pausing
 *    - More accurate pause frequency calculation
 * 
 * 3. Speech Emotion Recognition:
 *    - Train or use pre-trained model for emotion in voice
 *    - Detect confidence, nervousness, enthusiasm
 * 
 * 4. Real-time Transcription:
 *    - Integrate Web Speech API or Whisper for real-time transcription
 *    - Enable more accurate filler word detection
 */
