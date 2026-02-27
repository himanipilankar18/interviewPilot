/**
 * Communication Analysis Module
 * Analyzes answer structure, clarity, and storytelling ability
 */

import { CommunicationMetrics } from "./types";

export class CommunicationAnalyzer {
  private readonly STAR_KEYWORDS = {
    situation: ["situation", "context", "background", "scenario", "when"],
    task: ["task", "challenge", "goal", "objective", "responsibility"],
    action: [
      "action",
      "did",
      "implemented",
      "decided",
      "approached",
      "solved",
    ],
    result: [
      "result",
      "outcome",
      "achieved",
      "improved",
      "success",
      "impact",
    ],
  };

  /**
   * Analyze communication quality of a response
   */
  analyzeResponse(transcript: string): CommunicationMetrics {
    const metrics: CommunicationMetrics = {
      answerStructure: this.evaluateStructure(transcript),
      clarity: this.evaluateClarity(transcript),
      usesExamples: this.detectExamples(transcript),
      usesSTARMethod: this.detectSTARMethod(transcript),
      wordCount: this.countWords(transcript),
      averageSentenceLength: this.calculateAverageSentenceLength(transcript),
      vocabularyComplexity: this.evaluateVocabulary(transcript),
    };

    return metrics;
  }

  /**
   * Evaluate answer structure quality
   */
  private evaluateStructure(
    transcript: string
  ): "poor" | "fair" | "good" | "excellent" {
    const wordCount = this.countWords(transcript);
    const sentences = this.getSentences(transcript);
    const hasIntro = this.hasIntroduction(transcript);
    const hasConclusion = this.hasConclusion(transcript);

    // Too short
    if (wordCount < 30) return "poor";

    // Too long without structure
    if (wordCount > 300 && !hasIntro) return "fair";

    // Good length with some structure
    if (wordCount >= 50 && wordCount <= 200 && sentences.length >= 3) {
      if (hasIntro && hasConclusion) return "excellent";
      if (hasIntro || hasConclusion) return "good";
      return "fair";
    }

    return "fair";
  }

  /**
   * Evaluate clarity of response
   */
  private evaluateClarity(transcript: string): number {
    let score = 100;

    const sentences = this.getSentences(transcript);
    const avgLength = this.calculateAverageSentenceLength(transcript);

    // Penalize very long or very short sentences
    if (avgLength > 30 || avgLength < 5) {
      score -= 20;
    }

    // Penalize lack of variety in sentence structure
    if (sentences.length > 0) {
      const lengthVariance = this.calculateVariance(
        sentences.map((s) => s.split(/\s+/).length)
      );
      if (lengthVariance < 10) {
        score -= 15; // Monotonous sentence structure
      }
    }

    // Check for run-on sentences (> 40 words)
    const runOnSentences = sentences.filter(
      (s) => s.split(/\s+/).length > 40
    ).length;
    score -= runOnSentences * 10;

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Detect if response uses specific examples
   */
  private detectExamples(transcript: string): boolean {
    const exampleKeywords = [
      "example",
      "instance",
      "specifically",
      "particular",
      "case",
      "time when",
      "for instance",
    ];

    const lowerTranscript = transcript.toLowerCase();
    return exampleKeywords.some((keyword) => lowerTranscript.includes(keyword));
  }

  /**
   * Detect STAR method usage (Situation, Task, Action, Result)
   */
  private detectSTARMethod(transcript: string): boolean {
    const lowerTranscript = transcript.toLowerCase();
    let starScore = 0;

    // Check each STAR component
    for (const [component, keywords] of Object.entries(this.STAR_KEYWORDS)) {
      const hasComponent = keywords.some((keyword) =>
        lowerTranscript.includes(keyword)
      );
      if (hasComponent) starScore++;
    }

    // Consider STAR method used if at least 3 components present
    return starScore >= 3;
  }

  /**
   * Count words in transcript
   */
  private countWords(transcript: string): number {
    return transcript.trim().split(/\s+/).filter((w) => w.length > 0).length;
  }

  /**
   * Get sentences from transcript
   */
  private getSentences(transcript: string): string[] {
    return transcript
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  /**
   * Calculate average sentence length
   */
  private calculateAverageSentenceLength(transcript: string): number {
    const sentences = this.getSentences(transcript);
    if (sentences.length === 0) return 0;

    const totalWords = sentences.reduce(
      (sum, sentence) => sum + this.countWords(sentence),
      0
    );

    return Math.round(totalWords / sentences.length);
  }

  /**
   * Evaluate vocabulary complexity
   */
  private evaluateVocabulary(transcript: string): number {
    const words = transcript.toLowerCase().split(/\s+/);
    const uniqueWords = new Set(words);

    // Lexical diversity = unique words / total words
    const diversity = uniqueWords.size / words.length;

    // Check for complex words (> 8 characters)
    const complexWords = words.filter((w) => w.length > 8).length;
    const complexityRatio = complexWords / words.length;

    // Score based on diversity and complexity
    const score = diversity * 50 + complexityRatio * 50;

    return Math.round(Math.min(100, score * 100));
  }

  /**
   * Check if response has an introduction
   */
  private hasIntroduction(transcript: string): boolean {
    const introKeywords = [
      "i would say",
      "in my experience",
      "let me tell you",
      "i remember",
      "let me share",
      "i'd like to",
    ];

    const firstSentence = this.getSentences(transcript)[0]?.toLowerCase() || "";
    return introKeywords.some((keyword) => firstSentence.includes(keyword));
  }

  /**
   * Check if response has a conclusion
   */
  private hasConclusion(transcript: string): boolean {
    const conclusionKeywords = [
      "in conclusion",
      "overall",
      "ultimately",
      "in the end",
      "as a result",
      "that's why",
      "learned",
    ];

    const sentences = this.getSentences(transcript);
    const lastSentence = sentences[sentences.length - 1]?.toLowerCase() || "";

    return conclusionKeywords.some((keyword) => lastSentence.includes(keyword));
  }

  /**
   * Calculate variance of an array of numbers
   */
  private calculateVariance(numbers: number[]): number {
    if (numbers.length === 0) return 0;

    const mean = numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
    const squaredDiffs = numbers.map((n) => Math.pow(n - mean, 2));
    const variance =
      squaredDiffs.reduce((sum, d) => sum + d, 0) / numbers.length;

    return variance;
  }

  /**
   * Generate improvement suggestions
   */
  generateSuggestions(metrics: CommunicationMetrics): string[] {
    const suggestions: string[] = [];

    // Structure suggestions
    if (metrics.answerStructure === "poor") {
      suggestions.push(
        "Try to provide more detailed answers (aim for 50-150 words)"
      );
    }

    // STAR method suggestion
    if (!metrics.usesSTARMethod) {
      suggestions.push(
        "Use the STAR method: describe the Situation, Task, Action, and Result"
      );
    }

    // Examples suggestion
    if (!metrics.usesExamples) {
      suggestions.push(
        "Include specific examples to illustrate your points"
      );
    }

    // Clarity suggestions
    if (metrics.clarity < 60) {
      suggestions.push(
        "Break down complex ideas into shorter, clearer sentences"
      );
    }

    // Sentence length suggestions
    if (metrics.averageSentenceLength > 30) {
      suggestions.push(
        "Shorten your sentences for better clarity (aim for 15-20 words per sentence)"
      );
    }

    return suggestions;
  }
}

// Export singleton instance
export const communicationAnalyzer = new CommunicationAnalyzer();
