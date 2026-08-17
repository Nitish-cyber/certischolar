// src/data/recommendations.js
// Explainable recommendations with step-by-step condition evaluation & evidence links

export const INITIAL_RECOMMENDATIONS = {
  "REC-2026-001": {
    id: "REC-2026-001",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    scholarshipId: "SCH-001",
    scholarshipName: "Merit Scholarship 2026",
    status: "Recommended", // Recommended, Not Recommended, Review Required, Approved, Rejected
    generatedAt: "2026-08-13T10:00:00Z",
    reviewedBy: "Dr. Aruna Sengupta (Scholarship Officer)",
    reviewDate: "2026-08-13T14:30:00Z",
    decisionSummary: "Recommended for Merit Scholarship 2026 based on verified academic aggregate of 84.2% (recalculated and officer-confirmed) exceeding the 80.0% institutional threshold.",
    overallConfidenceScore: 97.2,
    
    // Core Explainability Breakdown (Section 32, 48)
    reasons: [
      { id: "r-1", text: "Academic percentage (84.2%) satisfies the required minimum threshold (≥ 80.0%).", status: "Pass", weight: "Critical" },
      { id: "r-2", text: "Required academic document (Semester VI Marksheet) is fully processed and extracted.", status: "Pass", weight: "Critical" },
      { id: "r-3", text: "Document calculation validation anomaly (84.2% vs 83.5%) resolved and confirmed by Verification Officer.", status: "Pass", weight: "High" },
      { id: "r-4", text: "Simulated verification response confirmed matching official registry record NIAT-2026-X99.", status: "Pass", weight: "High" },
      { id: "r-5", text: "Student maintains active enrollment with zero disciplinary infractions.", status: "Pass", weight: "Medium" }
    ],

    // Condition Matrix
    conditionEvaluations: [
      { condition: "Percentage ≥ 80.0%", expected: "≥ 80.0%", actual: "84.2%", result: "Passed", impact: "Satisfied" },
      { condition: "Marksheet Verification", expected: "Verified / Supported", actual: "Simulated Verification Supported", result: "Passed", impact: "Satisfied" },
      { condition: "Validation Checks", expected: "Passed / Resolved", actual: "Resolved by Officer", result: "Passed", impact: "Satisfied" },
      { condition: "Active Bonafide Enrolment", expected: "True", actual: "Confirmed Active", result: "Passed", impact: "Satisfied" },
      { condition: "Disciplinary Record", expected: "Clean (0 infractions)", actual: "0 Infractions", result: "Passed", impact: "Satisfied" }
    ],

    // Evidence Chain (Section 47)
    evidenceChain: [
      { step: "Uploaded Document", detail: "BTech_Marksheet_2026.pdf (1.84 MB)", status: "Completed" },
      { step: "Extracted Field", detail: "Aggregate Marks: 421/500 (Recalculated: 84.2%)", status: "Completed" },
      { step: "Validation Result", detail: "Arithmetic sum verified; printed mismatch flagged & resolved", status: "Completed" },
      { step: "Verification Result", detail: "Simulated Credential Registry match token #NIAT-2026-X99", status: "Completed" },
      { step: "Scholarship Rule", detail: "Merit Condition Rule (Percentage ≥ 80.0%)", status: "Completed" },
      { step: "Final Recommendation", detail: "Recommended — Award Value: ₹50,000 / year", status: "Completed" }
    ],

    officerRemarks: "Marks recalculated and confirmed from 5 core theory subjects. Verification matches institutional records. Full recommendation approved."
  },

  "REC-2026-002": {
    id: "REC-2026-002",
    studentId: "STU-2024-002",
    studentName: "Aman Kumar",
    scholarshipId: "SCH-001",
    scholarshipName: "Merit Scholarship 2026",
    status: "Not Recommended",
    generatedAt: "2026-08-11T15:00:00Z",
    reviewedBy: "Dr. Aruna Sengupta",
    reviewDate: "2026-08-11T16:00:00Z",
    decisionSummary: "Not Recommended for Merit Scholarship 2026 because aggregate percentage (72.0%) does not satisfy the mandatory 80.0% academic threshold.",
    overallConfidenceScore: 98.5,
    
    reasons: [
      { id: "r-201", text: "Academic percentage (72.0%) is below the minimum required threshold of 80.0%.", status: "Fail", weight: "Critical" },
      { id: "r-202", text: "Candidate qualifies for Need-Based Assistance Scheme (SCH-003) due to family income ≤ ₹3,00,000. System recommends routing application to SCH-003.", status: "Info", weight: "Guidance" },
      { id: "r-203", text: "Submitted documents and identity checks passed with 100% verification.", status: "Pass", weight: "Medium" }
    ],

    conditionEvaluations: [
      { condition: "Percentage ≥ 80.0%", expected: "≥ 80.0%", actual: "72.0%", result: "Failed", impact: "Deficiency" },
      { condition: "Marksheet Verification", expected: "Verified", actual: "Verified by Authorised Source", result: "Passed", impact: "Satisfied" },
      { condition: "Active Enrolment", expected: "True", actual: "Confirmed Active", result: "Passed", impact: "Satisfied" }
    ],

    evidenceChain: [
      { step: "Uploaded Document", detail: "ECE_Sem6_Marksheet_Aman.pdf", status: "Completed" },
      { step: "Extracted Field", detail: "Aggregate Marks: 360/500 (72.0%)", status: "Completed" },
      { step: "Validation Result", detail: "Validation Passed", status: "Completed" },
      { step: "Scholarship Rule", detail: "Merit Rule (Percentage ≥ 80.0%)", status: "Failed" },
      { step: "Final Recommendation", detail: "Not Recommended (Advised to apply for Need-Based Scheme)", status: "Completed" }
    ],

    officerRemarks: "Application does not satisfy merit cutoff. Re-routed to Need-Based Financial Assistance Scheme (SCH-003)."
  }
};
