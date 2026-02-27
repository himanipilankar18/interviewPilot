/**
 * Report Builder
 * Formats feedback into structured reports
 */

import { FeedbackReport, feedbackGenerator } from "./feedbackGenerator";
import { OverallInterviewScore } from "../scoring/types";

export interface FormattedReport {
  metadata: {
    sessionId: string;
    date: Date;
    interviewType: string;
    duration: number;
  };
  scoresSummary: {
    overall: number;
    grade: string;
    breakdown: {
      confidence: number;
      communication: number;
      engagement: number;
    };
  };
  feedback: FeedbackReport;
  exportFormats: {
    text: string;
    json: string;
    html: string;
  };
}

export class ReportBuilder {
  /**
   * Build a complete formatted report
   */
  buildReport(
    sessionId: string,
    interviewType: string,
    duration: number,
    scores: OverallInterviewScore,
    feedback: FeedbackReport
  ): FormattedReport {
    return {
      metadata: {
        sessionId,
        date: new Date(),
        interviewType,
        duration,
      },
      scoresSummary: {
        overall: scores.totalScore,
        grade: scores.grade,
        breakdown: {
          confidence: scores.confidence.score,
          communication: scores.communication.score,
          engagement: scores.engagement.score,
        },
      },
      feedback,
      exportFormats: {
        text: feedbackGenerator.generateTextReport(feedback, scores),
        json: JSON.stringify({ scores, feedback }, null, 2),
        html: this.generateHTMLReport(scores, feedback),
      },
    };
  }

  /**
   * Generate HTML report
   */
  private generateHTMLReport(
    scores: OverallInterviewScore,
    feedback: FeedbackReport
  ): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>InterviewPilot Report</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    h1 { color: #2563eb; }
    .score { font-size: 48px; font-weight: bold; color: #2563eb; }
    .grade { font-size: 24px; color: #10b981; }
    .section { margin: 20px 0; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; }
    ul { list-style: none; padding: 0; }
    li { padding: 8px; margin: 4px 0; background: #f3f4f6; border-radius: 4px; }
  </style>
</head>
<body>
  <h1>InterviewPilot - Performance Report</h1>
  <div class="section">
    <h2>Overall Score</h2>
    <div class="score">${scores.totalScore}/100</div>
    <div class="grade">Grade: ${scores.grade}</div>
  </div>
  <div class="section">
    <h2>Strengths</h2>
    <ul>
      ${feedback.strengths.map((s) => `<li>✓ ${s}</li>`).join("")}
    </ul>
  </div>
  <div class="section">
    <h2>Areas for Improvement</h2>
    <ul>
      ${feedback.improvements.map((i) => `<li>→ ${i}</li>`).join("")}
    </ul>
  </div>
  <div class="section">
    <h2>Suggestions</h2>
    <ul>
      ${feedback.suggestions.map((s) => `<li>💡 ${s}</li>`).join("")}
    </ul>
  </div>
</body>
</html>
    `;
  }
}

// Export singleton instance
export const reportBuilder = new ReportBuilder();
