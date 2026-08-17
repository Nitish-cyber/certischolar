// src/data/scholarshipRules.js
// Configurable Scholarship Rule Engine with AND/OR logic, thresholds, and requisite documents

export const INITIAL_SCHOLARSHIP_RULES = {
  "SCH-001": {
    scholarshipId: "SCH-001",
    scholarshipName: "Merit Scholarship 2026",
    logicOperator: "AND",
    description: "Evaluates academic performance, document validity, and simulated verification status",
    conditions: [
      {
        id: "cond-01",
        label: "Academic Percentage Threshold",
        field: "percentage",
        operator: ">=",
        targetValue: 80.0,
        unit: "%",
        required: true,
        sourceDocument: "Marksheet",
        explanation: "Candidate must achieve aggregate academic percentage at or above 80.0%."
      },
      {
        id: "cond-02",
        label: "Marksheet Verification Status",
        field: "verificationStatus",
        operator: "IN",
        targetValue: ["Verified by Authorised Source", "Simulated Verification Supported"],
        required: true,
        sourceDocument: "Marksheet",
        explanation: "Submitted marksheet must have verified status or supported simulated match."
      },
      {
        id: "cond-03",
        label: "Document Validation Checks Passed",
        field: "validationStatus",
        operator: "IN",
        targetValue: ["Passed", "Resolved by Officer"],
        required: true,
        sourceDocument: "Marksheet",
        explanation: "All arithmetic recalculations and checksum validations must pass without unaddressed warnings."
      },
      {
        id: "cond-04",
        label: "Active Enrollment Confirmation",
        field: "isEnrolled",
        operator: "==",
        targetValue: true,
        required: true,
        sourceDocument: "Institutional Bonafide",
        explanation: "Student must be actively enrolled in an accredited undergraduate program."
      },
      {
        id: "cond-05",
        label: "Clean Disciplinary Record",
        field: "disciplinaryAction",
        operator: "==",
        targetValue: false,
        required: true,
        sourceDocument: "Institutional Record",
        explanation: "No active institutional or academic integrity infractions on record."
      }
    ]
  },
  "SCH-003": {
    scholarshipId: "SCH-003",
    scholarshipName: "Need-Based Financial Assistance Scheme",
    logicOperator: "AND",
    description: "Combines academic baseline with socio-economic family income thresholds",
    conditions: [
      {
        id: "cond-301",
        label: "Family Annual Income Ceiling",
        field: "annualIncome",
        operator: "<=",
        targetValue: 300000,
        unit: "₹ / year",
        required: true,
        sourceDocument: "Income Certificate",
        explanation: "Gross total family annual income certified by competent revenue authority must not exceed ₹3,00,000."
      },
      {
        id: "cond-302",
        label: "Academic Progression Baseline",
        field: "percentage",
        operator: ">=",
        targetValue: 65.0,
        unit: "%",
        required: true,
        sourceDocument: "Marksheet",
        explanation: "Candidate must maintain minimum passing standard of 65.0% aggregate."
      },
      {
        id: "cond-303",
        label: "Income Certificate Verification",
        field: "verificationStatus",
        operator: "IN",
        targetValue: ["Verified by Authorised Source", "Simulated Verification Supported"],
        required: true,
        sourceDocument: "Income Certificate",
        explanation: "Income certificate must be verified against revenue registry."
      }
    ]
  },
  "SCH-004": {
    scholarshipId: "SCH-004",
    scholarshipName: "Women in Technology Fellowship",
    logicOperator: "AND",
    description: "Evaluates gender diversity, STEM discipline enrolment, and academic standing",
    conditions: [
      {
        id: "cond-401",
        label: "Candidate Gender",
        field: "gender",
        operator: "==",
        targetValue: "Female",
        required: true,
        sourceDocument: "Identity Document",
        explanation: "Open to female students pursuing designated STEM engineering courses."
      },
      {
        id: "cond-402",
        label: "Academic Percentage in STEM",
        field: "percentage",
        operator: ">=",
        targetValue: 75.0,
        unit: "%",
        required: true,
        sourceDocument: "Marksheet",
        explanation: "Academic score must equal or exceed 75.0% aggregate in current semester."
      },
      {
        id: "cond-403",
        label: "Marksheet & ID Verification",
        field: "verificationStatus",
        operator: "IN",
        targetValue: ["Verified by Authorised Source", "Simulated Verification Supported"],
        required: true,
        sourceDocument: "Marksheet",
        explanation: "Documents must pass identity binding and verification."
      }
    ]
  }
};
