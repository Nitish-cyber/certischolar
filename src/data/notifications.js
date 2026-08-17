// src/data/notifications.js
// Workflow and role-based notifications

export const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-001",
    role: "Verification Officer",
    type: "warning",
    title: "Validation Inconsistency Flagged",
    message: "Marksheet DOC-2026-001 (Priya Sharma) has a percentage discrepancy (84.2% calculated vs 83.5% printed).",
    timestamp: "10 minutes ago",
    link: "/documents/DOC-2026-001",
    isRead: false
  },
  {
    id: "notif-002",
    role: "Verification Officer",
    type: "alert",
    title: "Low OCR Confidence Detected",
    message: "Marksheet DOC-2026-006 (Ananya Sharma) has 58% confidence on Student Name. Manual verification required.",
    timestamp: "25 minutes ago",
    link: "/ocr/DOC-2026-006",
    isRead: false
  },
  {
    id: "notif-003",
    role: "Scholarship Officer",
    type: "success",
    title: "New Recommendation Generated",
    message: "Merit Scholarship 2026 recommendation ready for Priya Sharma (Aggregate: 84.2%).",
    timestamp: "1 hour ago",
    link: "/recommendations/REC-2026-001",
    isRead: false
  },
  {
    id: "notif-004",
    role: "Student",
    type: "info",
    title: "Document Verification Updated",
    message: "Your Semester VI Marksheet has been verified against the simulated institutional registry.",
    timestamp: "2 hours ago",
    link: "/documents/DOC-2026-001",
    isRead: false
  },
  {
    id: "notif-005",
    role: "Administrator",
    type: "system",
    title: "OCR Confidence Threshold Enforced",
    message: "System flagged 4 documents below 70.0% confidence threshold during the morning batch run.",
    timestamp: "3 hours ago",
    link: "/audit",
    isRead: true
  }
];
