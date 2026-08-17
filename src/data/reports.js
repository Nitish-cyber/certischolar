// src/data/reports.js
// Pre-configured reports for Students, Verification Officers, Scholarship Committee, and University Administration

export const INITIAL_REPORTS = [
  {
    id: "REP-001",
    type: "Student Assessment",
    title: "Student Document & Scholarship Evaluation Dossier",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    generatedAt: "2026-08-13T15:00:00Z",
    status: "Generated",
    summary: "Complete evaluation bundle containing 4 verified documents, OCR confidence scores, arithmetic validation logs, and Merit Scholarship approval rationale.",
    metrics: {
      documentsProcessed: 4,
      meanConfidence: 96.4,
      validationStatus: "Resolved & Passed",
      verificationStatus: "Simulated Verification Supported",
      scholarshipResult: "Merit Scholarship Recommended & Approved",
      awardAmount: "₹50,000 / year"
    }
  },
  {
    id: "REP-002",
    type: "Verification Audit",
    title: "Institutional Document Verification & OCR Accuracy Report",
    period: "Academic Cycle 2025-2026",
    generatedAt: "2026-08-13T16:00:00Z",
    status: "Generated",
    summary: "Comprehensive breakdown of 1,245 processed documents, OCR confidence distribution, manual review turnaround times, and exception resolutions.",
    metrics: {
      totalProcessed: 1245,
      autoVerified: 1001,
      manualReviewQueue: 64,
      pendingProvider: 37,
      arithmeticMismatchesResolved: 18,
      lowConfidenceFlagsResolved: 12
    }
  },
  {
    id: "REP-003",
    type: "Scholarship Committee",
    title: "Scholarship Allocation & Eligibility Recommendation Summary",
    period: "August 2026 Cohort",
    generatedAt: "2026-08-13T16:30:00Z",
    status: "Generated",
    summary: "Institutional disbursement report covering 6 active scholarship schemes, 782 eligible candidates, and explainable decision trees.",
    metrics: {
      totalApplications: 4072,
      eligibleApplications: 2338,
      recommendedForAward: 1904,
      totalDisbursementCommitment: "₹1,48,75,000",
      complianceRate: "100% Traceable Evidence"
    }
  },
  {
    id: "REP-004",
    type: "Institutional Performance",
    title: "Institutional Processing Efficiency & Turnaround Audit",
    period: "Q3 2026",
    generatedAt: "2026-08-13T17:00:00Z",
    status: "Generated",
    summary: "Executive summary for Dean & Registrar demonstrating 74% reduction in manual verification overhead through AI-assisted extraction.",
    metrics: {
      processingEfficiencyGain: "+74%",
      avgProcessingTimePerDoc: "1.42s (AI) vs 4.8min (Manual)",
      errorDetectionRate: "99.4%",
      auditCompliance: "100%"
    }
  }
];
