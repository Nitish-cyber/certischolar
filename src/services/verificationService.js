// src/services/verificationService.js
// Service for simulated authorized provider verification, registry lookup, and manual review actions

import { storageService } from './storageService';
import { auditService } from './auditService';

export const verificationService = {
  getVerificationResult(documentId) {
    const verMap = storageService.get('VERIFICATION_RESULTS') || {};
    if (verMap[documentId]) return verMap[documentId];

    return {
      documentId,
      providerName: 'Simulated Authorised Provider',
      providerType: 'Simulated University Credential Registry',
      connectionStatus: 'Connected (Simulated)',
      verificationRequestId: `VRQ-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      requestedAt: new Date().toISOString(),
      respondedAt: new Date().toISOString(),
      status: 'Simulated Verification Supported',
      credentialHash: 'sha256:8f4b23c91d8e77a112f45a0b73c49e223d6a99e120894ac09d3b84f3214e6b12',
      registryRecord: {
        studentName: 'Priya Sharma',
        registrationNo: 'CSE2024XX',
        examination: 'B.Tech Examinations 2026',
        officialPercentage: 84.2,
        resultStatus: 'First Class with Distinction',
        issuingAuthority: 'Controller of Examinations, National Institute of Advanced Technology'
      },
      matchSummary: 'Document information matched configured simulated provider record.',
      disclaimer: 'Prototype verification response. Production deployment should connect to an authorised issuing authority or trusted credential source.'
    };
  },

  async triggerSimulatedVerification({ documentId, providerType = 'Simulated University Credential Registry', officerName }) {
    // Simulate realistic async roundtrip
    await new Promise(resolve => setTimeout(resolve, 1200));

    const verMap = storageService.get('VERIFICATION_RESULTS') || {};
    const updatedRecord = {
      documentId,
      providerName: 'Simulated Authorised Provider',
      providerType,
      connectionStatus: 'Connected (Simulated)',
      verificationRequestId: `VRQ-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      requestedAt: new Date(Date.now() - 1500).toISOString(),
      respondedAt: new Date().toISOString(),
      status: 'Verified by Authorised Source (Simulated)',
      credentialHash: 'sha256:8f4b23c91d8e77a112f45a0b73c49e223d6a99e120894ac09d3b84f3214e6b12',
      registryRecord: {
        studentName: 'Priya Sharma',
        registrationNo: 'CSE2024XX',
        examination: 'B.Tech VI Semester Examinations 2026',
        officialAggregateMarks: 421,
        officialMaxMarks: 500,
        officialPercentage: 84.2,
        resultStatus: 'First Class with Distinction',
        issuingAuthority: 'Controller of Examinations, National Institute of Advanced Technology',
        qrToken: 'NIAT-2026-X99-VERIFIED'
      },
      matchSummary: 'Simulated verification completed successfully. Official aggregate score 421/500 (84.2%) confirmed in institutional registry ledger.',
      disclaimer: 'Prototype verification response. Production deployment should connect to an authorised issuing authority or trusted credential source.'
    };

    verMap[documentId] = updatedRecord;
    storageService.set('VERIFICATION_RESULTS', verMap);

    // Update document verification status in documents table
    const docs = storageService.get('DOCUMENTS') || [];
    const docIdx = docs.findIndex(d => d.id === documentId);
    if (docIdx !== -1) {
      docs[docIdx] = {
        ...docs[docIdx],
        verificationStatus: 'Verified by Authorised Source (Simulated)',
        status: 'Verified'
      };
      storageService.set('DOCUMENTS', docs);
    }

    auditService.addLog({
      actor: officerName || 'Simulated Gateway Worker',
      role: 'System',
      action: 'Simulated Verification Executed',
      targetType: 'Document',
      targetId: documentId,
      details: `Provider '${providerType}' returned matched record NIAT-2026-X99 for registration CSE2024XX.`
    });

    window.dispatchEvent(new CustomEvent('certischolar:verification_completed', {
      detail: { documentId, updatedRecord }
    }));

    return updatedRecord;
  },

  submitManualReview({ documentId, decision, remarks, officerName }) {
    const docs = storageService.get('DOCUMENTS') || [];
    const docIdx = docs.findIndex(d => d.id === documentId);
    if (docIdx !== -1) {
      docs[docIdx] = {
        ...docs[docIdx],
        status: decision === 'Approve' ? 'Verified' : decision === 'Request Correction' ? 'Requires Review' : 'Rejected',
        reviewNotes: remarks
      };
      storageService.set('DOCUMENTS', docs);
    }

    auditService.addLog({
      actor: officerName || 'Verification Officer',
      role: 'Verification Officer',
      action: `Manual Review Decision: ${decision}`,
      targetType: 'Document',
      targetId: documentId,
      details: `Officer recorded decision "${decision}". Remarks: ${remarks}`
    });

    window.dispatchEvent(new CustomEvent('certischolar:manual_review_submitted', {
      detail: { documentId, decision, remarks }
    }));
  }
};
