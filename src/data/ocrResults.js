// src/data/ocrResults.js
// OCR Bounding boxes, text blocks, confidence distribution per document

export const INITIAL_OCR_RESULTS = {
  "DOC-2026-001": {
    documentId: "DOC-2026-001",
    documentTitle: "BTech_Marksheet_2026.pdf",
    totalPages: 2,
    totalTextRegions: 247,
    detectedFieldsCount: 32,
    meanConfidence: 96.4,
    processingDurationMs: 1420,
    engine: "Institutional Document OCR v4.2 (Simulated)",
    pages: [
      {
        pageNumber: 1,
        width: 800,
        height: 1100,
        regions: [
          {
            id: "reg-header",
            label: "Header / University Name",
            fieldKey: "institution",
            text: "NATIONAL INSTITUTE OF ADVANCED TECHNOLOGY",
            confidence: 97.5,
            bbox: { x: 80, y: 45, w: 640, h: 40 },
            status: "Verified"
          },
          {
            id: "reg-doc-title",
            label: "Document Classification",
            fieldKey: "documentType",
            text: "STATEMENT OF GRADES & MARKS — SEMESTER VI",
            confidence: 99.0,
            bbox: { x: 120, y: 95, w: 560, h: 28 },
            status: "Verified"
          },
          {
            id: "reg-student-name",
            label: "Student Name",
            fieldKey: "studentName",
            text: "Priya Sharma",
            confidence: 99.2,
            bbox: { x: 180, y: 160, w: 220, h: 26 },
            status: "Verified"
          },
          {
            id: "reg-reg-no",
            label: "Registration Number",
            fieldKey: "registrationNo",
            text: "CSE2024XX",
            confidence: 98.4,
            bbox: { x: 520, y: 160, w: 180, h: 26 },
            status: "Verified"
          },
          {
            id: "reg-prog",
            label: "Academic Programme",
            fieldKey: "programme",
            text: "B.Tech Computer Science & Engineering",
            confidence: 98.0,
            bbox: { x: 180, y: 195, w: 320, h: 24 },
            status: "Verified"
          },
          {
            id: "reg-exam-year",
            label: "Examination Year",
            fieldKey: "examinationYear",
            text: "2026",
            confidence: 99.1,
            bbox: { x: 520, y: 195, w: 100, h: 24 },
            status: "Verified"
          },
          // Subjects
          {
            id: "reg-sub-1",
            label: "Subject 1: Advanced Algorithms",
            fieldKey: "subject_1_marks",
            text: "CS-601 Advanced Algorithms : 82 / 100",
            confidence: 96.8,
            bbox: { x: 100, y: 260, w: 600, h: 24 },
            status: "Verified"
          },
          {
            id: "reg-sub-2",
            label: "Subject 2: Distributed Systems",
            fieldKey: "subject_2_marks",
            text: "CS-602 Distributed Systems : 91 / 100",
            confidence: 98.2,
            bbox: { x: 100, y: 295, w: 600, h: 24 },
            status: "Verified"
          },
          {
            id: "reg-sub-3",
            label: "Subject 3: Machine Learning & AI",
            fieldKey: "subject_3_marks",
            text: "CS-603 Machine Learning : 76 / 100",
            confidence: 95.4,
            bbox: { x: 100, y: 330, w: 600, h: 24 },
            status: "Verified"
          },
          {
            id: "reg-sub-4",
            label: "Subject 4: Cloud Computing",
            fieldKey: "subject_4_marks",
            text: "CS-604 Cloud Computing : 88 / 100",
            confidence: 97.6,
            bbox: { x: 100, y: 365, w: 600, h: 24 },
            status: "Verified"
          },
          {
            id: "reg-sub-5",
            label: "Subject 5: Information Security",
            fieldKey: "subject_5_marks",
            text: "CS-605 Information Security : 84 / 100",
            confidence: 96.9,
            bbox: { x: 100, y: 400, w: 600, h: 24 },
            status: "Verified"
          },
          // Totals and printed percentage
          {
            id: "reg-total-marks",
            label: "Calculated / Extracted Total",
            fieldKey: "totalMarks",
            text: "TOTAL: 421 / 500",
            confidence: 96.2,
            bbox: { x: 450, y: 445, w: 250, h: 28 },
            status: "Verified"
          },
          {
            id: "reg-percentage",
            label: "Printed Percentage (Discrepancy)",
            fieldKey: "percentage",
            text: "PERCENTAGE: 83.5%", // Mismatched printed value
            confidence: 94.0,
            bbox: { x: 450, y: 480, w: 250, h: 28 },
            status: "Requires Review",
            note: "Recalculated sum (421/500) gives 84.2%. Printed sheet lists 83.5%."
          },
          {
            id: "reg-sign-auth",
            label: "Controller of Examinations Seal",
            fieldKey: "authoritySeal",
            text: "[DIGITAL SEAL] Controller of Examinations — Verified Token #NIAT-2026-X99",
            confidence: 98.8,
            bbox: { x: 450, y: 550, w: 260, h: 50 },
            status: "Verified"
          }
        ]
      }
    ]
  },
  "DOC-2026-006": {
    documentId: "DOC-2026-006",
    documentTitle: "ME_Semester_Marksheet_Scan.pdf",
    totalPages: 1,
    totalTextRegions: 184,
    detectedFieldsCount: 24,
    meanConfidence: 68.2,
    processingDurationMs: 1650,
    engine: "Institutional Document OCR v4.2 (Simulated)",
    pages: [
      {
        pageNumber: 1,
        width: 800,
        height: 1100,
        regions: [
          {
            id: "reg-me-name",
            label: "Student Name (Low Confidence)",
            fieldKey: "studentName",
            text: "Ananya Sh...",
            confidence: 58.0,
            bbox: { x: 180, y: 160, w: 220, h: 26 },
            status: "Low Confidence",
            note: "Smudge on document corner reduced character recognition confidence below 70% threshold."
          },
          {
            id: "reg-me-reg",
            label: "Registration Number",
            fieldKey: "registrationNo",
            text: "ME2024-088",
            confidence: 91.2,
            bbox: { x: 520, y: 160, w: 180, h: 26 },
            status: "Verified"
          }
        ]
      }
    ]
  }
};
