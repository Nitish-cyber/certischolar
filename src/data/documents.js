// src/data/documents.js
// 100+ Realistic document items linked to students

export const INITIAL_DOCUMENTS = [
  // PRIYA SHARMA - Flagship Demo Marksheet
  {
    id: "DOC-2026-001",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    registrationNo: "CSE2024XX",
    title: "BTech_Marksheet_2026.pdf",
    fileName: "BTech_Marksheet_2026.pdf",
    fileSize: "1.84 MB",
    pageCount: 2,
    documentType: "Marksheet",
    uploadDate: "2026-08-12T10:30:00Z",
    processedDate: "2026-08-12T10:30:14Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Warning", // Inconsistency detected
    verificationStatus: "Simulated Verification Supported",
    overallConfidence: 96.4,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Academic Percentage Requirement (≥80%)",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-001", "SCH-004"]
    },
    flag: "inconsistency_demo",
    flagReason: "Calculated percentage (84.2%) differs from printed percentage (83.5%) by 0.7%",
    status: "Requires Review",
    previewUrl: "/mock_docs/marksheet_priya.png"
  },
  // PRIYA SHARMA - Identity Document
  {
    id: "DOC-2026-002",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    registrationNo: "CSE2024XX",
    title: "Aadhaar_National_Identity.pdf",
    fileName: "Aadhaar_National_Identity.pdf",
    fileSize: "840 KB",
    pageCount: 1,
    documentType: "Identity Document",
    uploadDate: "2026-08-12T10:32:00Z",
    processedDate: "2026-08-12T10:32:08Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Passed",
    verificationStatus: "Verified by Authorised Source",
    overallConfidence: 99.2,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Identity & Residency Verification",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-001", "SCH-004"]
    },
    flag: "verified",
    status: "Verified",
    previewUrl: "/mock_docs/aadhaar_priya.png"
  },
  // PRIYA SHARMA - Income Certificate
  {
    id: "DOC-2026-003",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    registrationNo: "CSE2024XX",
    title: "Revenue_Income_Certificate_2026.pdf",
    fileName: "Revenue_Income_Certificate_2026.pdf",
    fileSize: "1.12 MB",
    pageCount: 1,
    documentType: "Income Certificate",
    uploadDate: "2026-08-12T10:35:00Z",
    processedDate: "2026-08-12T10:35:10Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Passed",
    verificationStatus: "Simulated Verification Supported",
    overallConfidence: 97.8,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Need-Based Income Ceiling Evaluation (≤₹5,00,000)",
      contribution: "Supporting Document",
      scholarshipsAffected: ["SCH-001", "SCH-004"]
    },
    flag: "verified",
    status: "Verified",
    previewUrl: "/mock_docs/income_priya.png"
  },
  // PRIYA SHARMA - Bonafide Certificate
  {
    id: "DOC-2026-004",
    studentId: "STU-2024-001",
    studentName: "Priya Sharma",
    registrationNo: "CSE2024XX",
    title: "Institutional_Bonafide_2026.pdf",
    fileName: "Institutional_Bonafide_2026.pdf",
    fileSize: "620 KB",
    pageCount: 1,
    documentType: "Academic Certificate",
    uploadDate: "2026-08-12T10:36:00Z",
    processedDate: "2026-08-12T10:36:05Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Passed",
    verificationStatus: "Verified by Authorised Source",
    overallConfidence: 98.9,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Current Enrollment Confirmation",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-001", "SCH-004"]
    },
    flag: "verified",
    status: "Verified",
    previewUrl: "/mock_docs/bonafide_priya.png"
  },
  // AMAN KUMAR - Marksheet (Below threshold)
  {
    id: "DOC-2026-005",
    studentId: "STU-2024-002",
    studentName: "Aman Kumar",
    registrationNo: "ECE2024-019",
    title: "ECE_Sem6_Marksheet_Aman.pdf",
    fileName: "ECE_Sem6_Marksheet_Aman.pdf",
    fileSize: "1.45 MB",
    pageCount: 1,
    documentType: "Marksheet",
    uploadDate: "2026-08-11T14:10:00Z",
    processedDate: "2026-08-11T14:10:12Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Passed",
    verificationStatus: "Verified by Authorised Source",
    overallConfidence: 98.5,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Academic Evaluation (72.0% - Below Merit Threshold 80%)",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-001", "SCH-003"]
    },
    flag: "ineligible_academic",
    flagReason: "Extracted 72.0% marks does not meet Merit scholarship minimum (80.0%)",
    status: "Validation Passed",
    previewUrl: "/mock_docs/marksheet_aman.png"
  },
  // ANANYA SHARMA - Low OCR Confidence Doc
  {
    id: "DOC-2026-006",
    studentId: "STU-2024-003",
    studentName: "Ananya Sharma",
    registrationNo: "ME2024-088",
    title: "ME_Semester_Marksheet_Scan.pdf",
    fileName: "ME_Semester_Marksheet_Scan.pdf",
    fileSize: "2.30 MB",
    pageCount: 1,
    documentType: "Marksheet",
    uploadDate: "2026-08-10T11:20:00Z",
    processedDate: "2026-08-10T11:20:15Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Warning",
    verificationStatus: "Pending",
    overallConfidence: 68.2, // Below 70% threshold!
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Academic Eligibility & Identity Binding",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-001", "SCH-004"]
    },
    flag: "low_confidence",
    flagReason: "Student Name OCR confidence is 58.0% (<70% threshold). Manual visual review required.",
    status: "Low Confidence",
    previewUrl: "/mock_docs/marksheet_ananya.png"
  },
  // RAJESH PATEL - Name Mismatch Document
  {
    id: "DOC-2026-007",
    studentId: "STU-2024-004",
    studentName: "Rajesh Patel",
    registrationNo: "EE2024-102",
    title: "Tehsildar_Income_Certificate.pdf",
    fileName: "Tehsildar_Income_Certificate.pdf",
    fileSize: "1.05 MB",
    pageCount: 1,
    documentType: "Income Certificate",
    uploadDate: "2026-08-09T09:45:00Z",
    processedDate: "2026-08-09T09:45:11Z",
    ocrStatus: "Completed",
    extractionStatus: "Completed",
    validationStatus: "Warning",
    verificationStatus: "Simulated Verification Supported",
    overallConfidence: 94.1,
    scholarshipImpact: {
      affectsScholarship: true,
      usedFor: "Need-Based Income Assessment (₹1,80,000)",
      contribution: "Mandatory Core Document",
      scholarshipsAffected: ["SCH-003", "SCH-006"]
    },
    flag: "cross_doc_mismatch",
    flagReason: "Name on Income Certificate ('Rajesh K. Patel') has extra middle initial compared to Marksheet ('Rajesh Patel').",
    status: "Requires Review",
    previewUrl: "/mock_docs/income_rajesh.png"
  },
  // Additional 95+ realistic document records
  ...Array.from({ length: 95 }).map((_, i) => {
    const docId = `DOC-2026-${String(i + 8).padStart(3, '0')}`;
    const studentIdx = (i % 36) + 5;
    const studentId = `STU-2024-${String(studentIdx).padStart(3, '0')}`;
    const docTypes = ["Marksheet", "Identity Document", "Income Certificate", "Category Certificate", "Academic Certificate", "Residence Certificate"];
    const docType = docTypes[i % docTypes.length];
    const isWarn = i % 7 === 0;
    const isLow = i % 11 === 0;
    const isPending = i % 6 === 0;
    const conf = isLow ? Math.round((55 + (i % 14)) * 10) / 10 : Math.round((91 + (i % 8.5)) * 10) / 10;
    
    let status = "Verified";
    let valStatus = "Passed";
    let verStatus = "Verified by Authorised Source";
    
    if (isLow) {
      status = "Low Confidence";
      valStatus = "Warning";
      verStatus = "Pending";
    } else if (isWarn) {
      status = "Requires Review";
      valStatus = "Warning";
      verStatus = "Simulated Verification Supported";
    } else if (isPending) {
      status = "Verification Pending";
      valStatus = "Passed";
      verStatus = "Pending";
    }

    return {
      id: docId,
      studentId: studentId,
      studentName: `Student ${studentIdx}`,
      registrationNo: `REG2024-${docType.substring(0, 2).toUpperCase()}-${String(studentIdx).padStart(3, '0')}`,
      title: `${docType.replace(/\s+/g, '_')}_${2026}_${String(i + 1).padStart(3, '0')}.pdf`,
      fileName: `${docType.replace(/\s+/g, '_')}_${2026}_${String(i + 1).padStart(3, '0')}.pdf`,
      fileSize: `${(0.8 + (i * 0.13) % 2.5).toFixed(2)} MB`,
      pageCount: docType === "Marksheet" ? 2 : 1,
      documentType: docType,
      uploadDate: `2026-08-${String(1 + (i % 12)).padStart(2, '0')}T${String(9 + (i % 8)).padStart(2, '0')}:${String(10 + (i % 45)).padStart(2, '0')}:00Z`,
      processedDate: `2026-08-${String(1 + (i % 12)).padStart(2, '0')}T${String(9 + (i % 8)).padStart(2, '0')}:${String(10 + (i % 45) + 1).padStart(2, '0')}:12Z`,
      ocrStatus: "Completed",
      extractionStatus: "Completed",
      validationStatus: valStatus,
      verificationStatus: verStatus,
      overallConfidence: conf,
      scholarshipImpact: {
        affectsScholarship: true,
        usedFor: `${docType} validation for scholarship eligibility`,
        contribution: docType === "Marksheet" ? "Mandatory Core Document" : "Supporting Evidence",
        scholarshipsAffected: ["SCH-001", "SCH-003"]
      },
      flag: isWarn ? "review_flag" : (isLow ? "low_conf_flag" : "standard"),
      flagReason: isWarn ? "Minor checksum verification anomaly detected" : (isLow ? "OCR character confidence below standard 70% threshold" : "Standard processed item"),
      status: status,
      previewUrl: "/mock_docs/standard_doc.png"
    };
  })
];
