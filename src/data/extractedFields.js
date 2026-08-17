// src/data/extractedFields.js
// Structured extracted fields per document with confidence level, validation, and correction history

export const INITIAL_EXTRACTED_FIELDS = {
  "DOC-2026-001": [
    {
      id: "f-001",
      fieldKey: "studentName",
      fieldName: "Student Name",
      extractedValue: "Priya Sharma",
      normalizedValue: "PRIYA SHARMA",
      confidence: 99.2,
      confidenceLevel: "High", // High: 90-100%, Medium: 70-89%, Low: <70%
      status: "Verified",
      isEditable: true,
      originalValue: "Priya Sharma",
      isCorrected: false,
      history: []
    },
    {
      id: "f-002",
      fieldKey: "registrationNo",
      fieldName: "Registration Number",
      extractedValue: "CSE2024XX",
      normalizedValue: "CSE2024XX",
      confidence: 98.4,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: true,
      originalValue: "CSE2024XX",
      isCorrected: false,
      history: []
    },
    {
      id: "f-003",
      fieldKey: "institution",
      fieldName: "Institution Name",
      extractedValue: "National Institute of Advanced Technology",
      normalizedValue: "NATIONAL INSTITUTE OF ADVANCED TECHNOLOGY",
      confidence: 97.5,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: false,
      originalValue: "National Institute of Advanced Technology",
      isCorrected: false,
      history: []
    },
    {
      id: "f-004",
      fieldKey: "programme",
      fieldName: "Academic Programme",
      extractedValue: "B.Tech Computer Science & Engineering",
      normalizedValue: "B.TECH CSE",
      confidence: 98.0,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: true,
      originalValue: "B.Tech Computer Science & Engineering",
      isCorrected: false,
      history: []
    },
    {
      id: "f-005",
      fieldKey: "examinationYear",
      fieldName: "Examination Year",
      extractedValue: "2026",
      normalizedValue: "2026",
      confidence: 99.1,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: false,
      originalValue: "2026",
      isCorrected: false,
      history: []
    },
    {
      id: "f-006",
      fieldKey: "totalMarks",
      fieldName: "Total Marks",
      extractedValue: "421 / 500",
      normalizedValue: "421",
      confidence: 96.2,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: true,
      originalValue: "421 / 500",
      isCorrected: false,
      history: []
    },
    {
      id: "f-007",
      fieldKey: "percentage",
      fieldName: "Percentage (Printed vs Calculated)",
      extractedValue: "83.5%",
      normalizedValue: "83.5",
      confidence: 94.0,
      confidenceLevel: "High",
      status: "Requires Review",
      isEditable: true,
      originalValue: "83.5%",
      isCorrected: false,
      reviewReason: "Calculated sum of 5 subjects is 421/500 = 84.2%. Printed sheet states 83.5% (difference of 0.7%).",
      history: []
    },
    {
      id: "f-008",
      fieldKey: "authoritySeal",
      fieldName: "Authority Seal / Digital Signature",
      extractedValue: "Verified Token #NIAT-2026-X99",
      normalizedValue: "NIAT-2026-X99",
      confidence: 98.8,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: false,
      originalValue: "Verified Token #NIAT-2026-X99",
      isCorrected: false,
      history: []
    }
  ],
  "DOC-2026-006": [
    {
      id: "f-020",
      fieldKey: "studentName",
      fieldName: "Student Name",
      extractedValue: "Ananya Sh...",
      normalizedValue: "ANANYA SHARMA",
      confidence: 58.0,
      confidenceLevel: "Low",
      status: "Low Confidence",
      isEditable: true,
      originalValue: "Ananya Sh...",
      isCorrected: false,
      reviewReason: "Confidence below 70% threshold. Requires visual verification and correction.",
      history: []
    },
    {
      id: "f-021",
      fieldKey: "registrationNo",
      fieldName: "Registration Number",
      extractedValue: "ME2024-088",
      normalizedValue: "ME2024-088",
      confidence: 91.2,
      confidenceLevel: "High",
      status: "Verified",
      isEditable: true,
      originalValue: "ME2024-088",
      isCorrected: false,
      history: []
    }
  ]
};
