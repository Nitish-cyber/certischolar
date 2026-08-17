// src/data/verificationResults.js
// Simulated Verification Provider payloads, verification records, and authority responses

export const INITIAL_VERIFICATION_RESULTS = {
  "DOC-2026-001": {
    documentId: "DOC-2026-001",
    providerName: "Simulated Authorised Provider",
    providerType: "Simulated University Credential Registry",
    connectionStatus: "Connected (Simulated)",
    verificationRequestId: "VRQ-2026-88491",
    requestedAt: "2026-08-13T09:15:00Z",
    respondedAt: "2026-08-13T09:15:03Z",
    status: "Simulated Verification Supported", // "Verified by Authorised Source", "Simulated Verification Supported", "Verification Pending", "Manual Review Required", "Failed"
    credentialHash: "sha256:8f4b23c91d8e77a112f45a0b73c49e223d6a99e120894ac09d3b84f3214e6b12",
    registryRecord: {
      studentName: "Priya Sharma",
      registrationNo: "CSE2024XX",
      examination: "B.Tech VI Semester Examinations 2026",
      officialAggregateMarks: 421,
      officialMaxMarks: 500,
      officialPercentage: 84.2,
      resultStatus: "First Class with Distinction",
      issuingAuthority: "Controller of Examinations, National Institute of Advanced Technology",
      qrToken: "NIAT-2026-X99-VERIFIED"
    },
    matchSummary: "Document marks matched official database record. Recalculated 84.2% verified against institutional central ledger.",
    disclaimer: "Prototype verification response. Production deployment should connect to an authorised issuing authority or trusted credential source."
  },
  "DOC-2026-002": {
    documentId: "DOC-2026-002",
    providerName: "Simulated Authorised Provider",
    providerType: "Simulated National Identity Gateway",
    connectionStatus: "Connected (Simulated)",
    verificationRequestId: "VRQ-2026-88492",
    requestedAt: "2026-08-12T10:32:05Z",
    respondedAt: "2026-08-12T10:32:07Z",
    status: "Verified by Authorised Source",
    credentialHash: "sha256:3a1b4c9e8d7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b",
    registryRecord: {
      fullName: "Priya Sharma",
      dob: "2004-05-18",
      gender: "Female",
      residenceState: "Karnataka",
      matchScore: 99.8
    },
    matchSummary: "Demographic details fully verified against simulated national identity repository.",
    disclaimer: "Prototype verification response. Production deployment should connect to an authorised issuing authority or trusted credential source."
  },
  "DOC-2026-003": {
    documentId: "DOC-2026-003",
    providerName: "Simulated Authorised Provider",
    providerType: "Simulated State Revenue Department API",
    connectionStatus: "Connected (Simulated)",
    verificationRequestId: "VRQ-2026-88493",
    requestedAt: "2026-08-12T10:35:05Z",
    respondedAt: "2026-08-12T10:35:08Z",
    status: "Simulated Verification Supported",
    credentialHash: "sha256:5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f",
    registryRecord: {
      certificateNumber: "REV/2026/INC/90124",
      applicantName: "Priya Sharma",
      familyAnnualIncome: 450000,
      validUntil: "2027-03-31",
      issuingTehsildar: "Tehsildar Office South Division"
    },
    matchSummary: "Annual income of ₹4,50,000 verified with valid validity period.",
    disclaimer: "Prototype verification response. Production deployment should connect to an authorised issuing authority or trusted credential source."
  }
};
