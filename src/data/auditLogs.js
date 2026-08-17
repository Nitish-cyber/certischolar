// src/data/auditLogs.js
// Immutable-style chronological audit trail with actors, actions, timestamps, and diffs

export const INITIAL_AUDIT_LOGS = [
  {
    id: "AUD-2026-901",
    timestamp: "2026-08-12T10:30:00Z",
    actor: "Priya Sharma (Student)",
    role: "Student",
    action: "Document Uploaded",
    targetType: "Document",
    targetId: "DOC-2026-001",
    details: "Uploaded BTech_Marksheet_2026.pdf (1.84 MB)",
    status: "Success"
  },
  {
    id: "AUD-2026-902",
    timestamp: "2026-08-12T10:30:02Z",
    actor: "Document Classifier Service",
    role: "System",
    action: "Document Classified",
    targetType: "Document",
    targetId: "DOC-2026-001",
    details: "Classified as Marksheet (Confidence: 98.0%)",
    status: "Success"
  },
  {
    id: "AUD-2026-903",
    timestamp: "2026-08-12T10:30:10Z",
    actor: "OCR Engine v4.2",
    role: "System",
    action: "OCR Text Extraction Completed",
    targetType: "Document",
    targetId: "DOC-2026-001",
    details: "Processed 247 text regions, extracted 32 candidate tokens. Mean confidence: 96.4%",
    status: "Success"
  },
  {
    id: "AUD-2026-904",
    timestamp: "2026-08-12T10:30:14Z",
    actor: "Validation Engine",
    role: "System",
    action: "Calculation Inconsistency Detected",
    targetType: "Document",
    targetId: "DOC-2026-001",
    details: "Recalculated sum (421/500 = 84.2%) does not match printed percentage (83.5%). Flagged for manual review.",
    status: "Warning"
  },
  {
    id: "AUD-2026-905",
    timestamp: "2026-08-13T09:10:00Z",
    actor: "Rajesh Verma (Verification Officer)",
    role: "Verification Officer",
    action: "Extracted Field Corrected",
    targetType: "Field",
    targetId: "f-007",
    details: "Field 'percentage' corrected from 83.5% to 84.2%. Reason: 'Printed value visually confirmed against subject sum; verified typographical discrepancy.'",
    diff: {
      field: "percentage",
      previousValue: "83.5%",
      newValue: "84.2%",
      reason: "Printed value visually confirmed against document; verified against individual subject marks sum."
    },
    status: "Success"
  },
  {
    id: "AUD-2026-906",
    timestamp: "2026-08-13T09:15:03Z",
    actor: "Simulated Verification Provider",
    role: "External Provider",
    action: "Verification Query Completed",
    targetType: "Document",
    targetId: "DOC-2026-001",
    details: "Matched registry record NIAT-2026-X99 with hash sha256:8f4b23... Status: Simulated Verification Supported",
    status: "Success"
  },
  {
    id: "AUD-2026-907",
    timestamp: "2026-08-13T10:00:00Z",
    actor: "Scholarship Decision Engine",
    role: "System",
    action: "Recommendation Generated",
    targetType: "Scholarship Application",
    targetId: "REC-2026-001",
    details: "Merit Scholarship 2026: Recommended (84.2% ≥ 80.0% threshold satisfied)",
    status: "Success"
  },
  {
    id: "AUD-2026-908",
    timestamp: "2026-08-13T14:30:00Z",
    actor: "Dr. Aruna Sengupta (Scholarship Officer)",
    role: "Scholarship Officer",
    action: "Recommendation Approved",
    targetType: "Scholarship Application",
    targetId: "REC-2026-001",
    details: "Approved scholarship recommendation with officer citation.",
    status: "Success"
  }
];
