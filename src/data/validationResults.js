// src/data/validationResults.js
// Academic Calculation Checks, Rule Validations, Cross-Document Consistency Matrix

export const INITIAL_VALIDATION_RESULTS = {
  "DOC-2026-001": {
    documentId: "DOC-2026-001",
    overallStatus: "Requires Review", // Passed, Warning, Requires Review, Failed
    hasInconsistency: true,
    inconsistencySummary: "Printed percentage (83.5%) differs from recalculated percentage (84.2%) by 0.7 percentage points.",
    
    // Detailed Academic Subject Calculation Check (Section 21)
    academicCalculation: {
      isCalculated: true,
      subjects: [
        { code: "CS-601", name: "Advanced Algorithms", maxMarks: 100, obtainedMarks: 82, passMarks: 40, status: "Pass" },
        { code: "CS-602", name: "Distributed Systems", maxMarks: 100, obtainedMarks: 91, passMarks: 40, status: "Pass" },
        { code: "CS-603", name: "Machine Learning & AI", maxMarks: 100, obtainedMarks: 76, passMarks: 40, status: "Pass" },
        { code: "CS-604", name: "Cloud Computing", maxMarks: 100, obtainedMarks: 88, passMarks: 40, status: "Pass" },
        { code: "CS-605", name: "Information Security", maxMarks: 100, obtainedMarks: 84, passMarks: 40, status: "Pass" }
      ],
      totalObtained: 421,
      totalMax: 500,
      calculatedPercentage: 84.2,
      printedPercentage: 83.5,
      difference: 0.7,
      isDifferencePositive: true,
      calculationStatus: "Inconsistency Detected",
      recommendedAction: "Verification Officer review required. If printed sheet has typographical error, officer can confirm 84.2% based on individual subject sum."
    },

    // Consistency Checks (Section 22)
    ruleChecks: [
      { id: "rc-1", name: "Required Fields Present", description: "Name, Registration, Subjects, Totals detected", status: "Pass", severity: "High" },
      { id: "rc-2", name: "Numeric & Range Checks", description: "All subject marks are valid integers between 0 and 100", status: "Pass", severity: "High" },
      { id: "rc-3", name: "Subject Totals Recalculation", description: "Sum of subjects equals calculated aggregate (421 / 500)", status: "Pass", severity: "High" },
      { id: "rc-4", name: "Percentage Consistency Check", description: "Calculated (84.2%) vs Printed (83.5%)", status: "Warning", severity: "Critical", note: "0.7% variance detected" },
      { id: "rc-5", name: "Examination Year Validity", description: "2026 matches current academic cycle", status: "Pass", severity: "Medium" },
      { id: "rc-6", name: "Registration Format Check", description: "Regex match ^[A-Z]{3}[0-9]{4}[A-Z0-9]{2}$", status: "Pass", severity: "High" },
      { id: "rc-7", name: "Institution Recognised Check", description: "National Institute of Advanced Technology in approved registry", status: "Pass", severity: "Medium" }
    ],

    // Cross-Document Consistency Matrix (Section 23)
    crossDocumentChecks: [
      {
        field: "Student Name",
        sources: [
          { docType: "Marksheet", value: "Priya Sharma", status: "Match" },
          { docType: "Identity Document", value: "Priya Sharma", status: "Match" },
          { docType: "Income Certificate", value: "Priya Sharma", status: "Match" },
          { docType: "Institutional Bonafide", value: "Priya Sharma", status: "Match" }
        ],
        status: "Pass",
        summary: "Name consistent across all 4 submitted documents"
      },
      {
        field: "Registration Number",
        sources: [
          { docType: "Marksheet", value: "CSE2024XX", status: "Match" },
          { docType: "Institutional Bonafide", value: "CSE2024XX", status: "Match" }
        ],
        status: "Pass",
        summary: "Registration number identical across institutional records"
      },
      {
        field: "Academic Programme",
        sources: [
          { docType: "Marksheet", value: "B.Tech Computer Science & Engineering", status: "Match" },
          { docType: "Institutional Bonafide", value: "B.Tech Computer Science & Engineering", status: "Match" }
        ],
        status: "Pass",
        summary: "Enrolled in B.Tech CSE (Semester VI)"
      }
    ]
  },

  "DOC-2026-007": {
    documentId: "DOC-2026-007",
    overallStatus: "Requires Review",
    hasInconsistency: true,
    inconsistencySummary: "Cross-document name mismatch detected between Income Certificate and Marksheet.",
    academicCalculation: null,
    ruleChecks: [
      { id: "rc-701", name: "Required Fields Present", description: "Certificate No, Name, Family Income, Tehsildar Seal", status: "Pass", severity: "High" },
      { id: "rc-702", name: "Income Amount Validity", description: "₹1,80,000 / annum is within valid format", status: "Pass", severity: "High" },
      { id: "rc-703", name: "Issuing Authority Verification", description: "Revenue Tehsildar Office District-42", status: "Pass", severity: "Medium" }
    ],
    crossDocumentChecks: [
      {
        field: "Student Name",
        sources: [
          { docType: "Marksheet", value: "Rajesh Patel", status: "Mismatch" },
          { docType: "Income Certificate", value: "Rajesh K. Patel", status: "Mismatch" },
          { docType: "Identity Document", value: "Rajesh Kumar Patel", status: "Mismatch" }
        ],
        status: "Warning",
        summary: "Name variation with middle initial 'K.' / 'Kumar'. Manual officer verification recommended."
      }
    ]
  }
};
