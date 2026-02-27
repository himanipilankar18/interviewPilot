/**
 * Feedback Generator Module
 * Generates AI-powered feedback and improvement suggestions
 */

import { OverallInterviewScore } from "../scoring/types";
import { CommunicationMetrics } from "../behavior-analysis/types";

export interface FeedbackReport {
  strengths: string[];
  improvements: string[];
  suggestions: string[];
  detailedAnalysis: {
    confidence: string;
    communication: string;
    engagement: string;
    nervousness: string;
  };
}

export class FeedbackGenerator {
  /**
   * Generate comprehensive feedback report
   */
  generateFeedback(
    scores: OverallInterviewScore,
    communicationMetrics: CommunicationMetrics[]
  ): FeedbackReport {
    return {
      strengths: this.identifyStrengths(scores),
      improvements: this.identifyImprovements(scores),
      suggestions: this.generateSuggestions(scores, communicationMetrics),
      detailedAnalysis: {
        confidence: this.analyzeConfidence(scores.confidence),
        communication: this.analyzeCommunication(scores.communication),
        engagement: this.analyzeEngagement(scores.engagement),
        nervousness: this.analyzeNervousness(scores.nervousness),
      },
    };
  }

  /**
   * Identify strengths from performance
   */
  private identifyStrengths(scores: OverallInterviewScore): string[] {
    const strengths: string[] = [];

    // Confidence strengths
    if (scores.confidence.breakdown.eyeContact >= 75) {
      strengths.push("Excellent eye contact - you maintained strong connection with the camera");
    }
    if (scores.confidence.breakdown.voiceStability >= 75) {
      strengths.push("Confident and stable voice tone throughout");
    }
    if (scores.confidence.breakdown.bodyLanguage >= 75) {
      strengths.push("Professional body language and posture");
    }

    // Communication strengths
    if (scores.communication.breakdown.clarity >= 75) {
      strengths.push("Clear and articulate communication");
    }
    if (scores.communication.breakdown.structure >= 75) {
      strengths.push("Well-structured answers with good flow");
    }
    if (scores.communication.breakdown.examples >= 75) {
      strengths.push("Effective use of specific examples to support your points");
    }

    // Engagement strengths
    if (scores.engagement.breakdown.enthusiasm >= 75) {
      strengths.push("Enthusiastic and positive demeanor");
    }

    // Overall performance
    if (scores.totalScore >= 85) {
      strengths.push("Outstanding overall interview performance");
    }

    return strengths.length > 0
      ? strengths
      : ["You showed good effort and engagement"];
  }

  /**
   * Identify areas for improvement
   */
  private identifyImprovements(scores: OverallInterviewScore): string[] {
    const improvements: string[] = [];

    // Confidence improvements
    if (scores.confidence.breakdown.eyeContact < 60) {
      improvements.push("Maintain more consistent eye contact with the camera");
    }
    if (scores.confidence.breakdown.voiceStability < 60) {
      improvements.push("Work on voice projection and tone stability");
    }

    // Communication improvements
    if (scores.communication.breakdown.clarity < 60) {
      improvements.push("Improve answer clarity by using shorter, more concise sentences");
    }
    if (scores.communication.breakdown.structure < 60) {
      improvements.push("Better structure your answers with clear beginning, middle, and end");
    }
    if (scores.communication.breakdown.examples < 50) {
      improvements.push("Include more specific examples to illustrate your points");
    }

    // Nervousness improvements
    if (scores.nervousness.level === "high") {
      improvements.push("Reduce nervousness through practice and relaxation techniques");
    }
    if (scores.nervousness.indicators.fillerWords > 10) {
      improvements.push("Reduce filler words like 'um', 'uh', and 'like'");
    }
    if (scores.nervousness.indicators.speakingPace === "too_fast") {
      improvements.push("Slow down your speaking pace for better clarity");
    }
    if (scores.nervousness.indicators.speakingPace === "too_slow") {
      improvements.push("Increase your speaking pace to sound more confident");
    }

    // Engagement improvements
    if (scores.engagement.breakdown.enthusiasm < 60) {
      improvements.push("Show more enthusiasm and energy in your responses");
    }

    return improvements.length > 0
      ? improvements
      : ["Continue practicing to maintain your strong performance"];
  }

  /**
   * Generate actionable suggestions
   */
  private generateSuggestions(
    scores: OverallInterviewScore,
    communicationMetrics: CommunicationMetrics[]
  ): string[] {
    const suggestions: string[] = [];

    // STAR method suggestion
    const usesSTAR = communicationMetrics.some((m) => m.usesSTARMethod);
    if (!usesSTAR) {
      suggestions.push(
        "Practice the STAR method: Situation, Task, Action, Result - structure your answers using this framework"
      );
    }

    // Speaking pace suggestion
    if (scores.nervousness.indicators.speakingPace !== "optimal") {
      suggestions.push(
        "Record yourself practicing and aim for 120-160 words per minute"
      );
    }

    // Eye contact suggestion
    if (scores.confidence.breakdown.eyeContact < 70) {
      suggestions.push(
        "Place a small dot or sticker near your camera to help maintain eye contact"
      );
    }

    // Filler words suggestion
    if (scores.nervousness.indicators.fillerWords > 8) {
      suggestions.push(
        "Practice pausing instead of using filler words - silence is better than 'um' or 'uh'"
      );
    }

    // Body language suggestion
    if (scores.confidence.breakdown.bodyLanguage < 70) {
      suggestions.push(
        "Sit upright, keep your shoulders back, and avoid excessive movement"
      );
    }

    // Smile suggestion
    if (scores.engagement.breakdown.enthusiasm < 60) {
      suggestions.push(
        "Smile naturally while speaking - it helps convey enthusiasm and confidence"
      );
    }

    // Example usage suggestion
    if (scores.communication.breakdown.examples < 60) {
      suggestions.push(
        "Prepare 3-5 strong examples from your experience to use in interviews"
      );
    }

    // Overall practice suggestion
    suggestions.push(
      "Practice with InterviewPilot regularly to track your improvement over time"
    );

    return suggestions;
  }

  /**
   * Detailed confidence analysis
   */
  private analyzeConfidence(confidence: any): string {
    let analysis = `Your confidence level is ${confidence.level}. `;

    if (confidence.breakdown.eyeContact >= 70) {
      analysis += "You maintain good eye contact. ";
    } else {
      analysis += "Focus on maintaining better eye contact with the camera. ";
    }

    if (confidence.breakdown.voiceStability >= 70) {
      analysis += "Your voice is stable and confident. ";
    } else {
      analysis += "Work on projecting your voice with more confidence. ";
    }

    return analysis;
  }

  /**
   * Detailed communication analysis
   */
  private analyzeCommunication(communication: any): string {
    let analysis = `Your communication quality is ${communication.level}. `;

    if (communication.breakdown.structure >= 70) {
      analysis += "Your answers are well-structured. ";
    } else {
      analysis += "Work on organizing your thoughts before answering. ";
    }

    if (communication.breakdown.clarity >= 70) {
      analysis += "You communicate clearly and effectively.";
    } else {
      analysis += "Focus on breaking down complex ideas into simpler terms.";
    }

    return analysis;
  }

  /**
   * Detailed engagement analysis
   */
  private analyzeEngagement(engagement: any): string {
    let analysis = `Your engagement level is ${engagement.level}. `;

    if (engagement.breakdown.enthusiasm >= 70) {
      analysis += "You show great enthusiasm for the topics discussed. ";
    } else {
      analysis += "Try to show more enthusiasm and interest in your responses. ";
    }

    if (engagement.breakdown.attentiveness >= 70) {
      analysis += "You demonstrate strong attentiveness.";
    } else {
      analysis += "Work on staying focused and attentive throughout.";
    }

    return analysis;
  }

  /**
   * Detailed nervousness analysis
   */
  private analyzeNervousness(nervousness: any): string {
    let analysis = `Your nervousness level is ${nervousness.level}. `;

    if (nervousness.level === "low") {
      analysis += "You appear calm and composed throughout the interview.";
    } else if (nervousness.level === "medium") {
      analysis += "Some signs of nervousness are present, but manageable. ";
      analysis += "Practice more to feel more comfortable.";
    } else {
      analysis += "Visible signs of nervousness detected. ";
      analysis += "Practice deep breathing and relaxation techniques before interviews.";
    }

    return analysis;
  }

  /**
   * Generate formatted text report
   */
  generateTextReport(feedback: FeedbackReport, scores: OverallInterviewScore): string {
    let report = `=== INTERVIEW PERFORMANCE REPORT ===\n\n`;
    report += `Overall Score: ${scores.totalScore}/100 (Grade: ${scores.grade})\n`;
    report += `Date: ${scores.timestamp.toLocaleDateString()}\n\n`;

    report += `--- SCORES BREAKDOWN ---\n`;
    report += `Confidence: ${scores.confidence.score}/100 (${scores.confidence.level})\n`;
    report += `Communication: ${scores.communication.score}/100 (${scores.communication.level})\n`;
    report += `Engagement: ${scores.engagement.score}/100 (${scores.engagement.level})\n`;
    report += `Nervousness: ${scores.nervousness.level}\n\n`;

    report += `--- STRENGTHS ---\n`;
    feedback.strengths.forEach((s, i) => {
      report += `${i + 1}. ${s}\n`;
    });

    report += `\n--- AREAS FOR IMPROVEMENT ---\n`;
    feedback.improvements.forEach((imp, i) => {
      report += `${i + 1}. ${imp}\n`;
    });

    report += `\n--- SUGGESTIONS ---\n`;
    feedback.suggestions.forEach((sug, i) => {
      report += `${i + 1}. ${sug}\n`;
    });

    report += `\n--- DETAILED ANALYSIS ---\n\n`;
    report += `Confidence:\n${feedback.detailedAnalysis.confidence}\n\n`;
    report += `Communication:\n${feedback.detailedAnalysis.communication}\n\n`;
    report += `Engagement:\n${feedback.detailedAnalysis.engagement}\n\n`;
    report += `Nervousness:\n${feedback.detailedAnalysis.nervousness}\n`;

    return report;
  }
}

// Export singleton instance
export const feedbackGenerator = new FeedbackGenerator();
