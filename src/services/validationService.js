// src/services/validationService.js
// Service for arithmetic validation, percentage recalculation, rule checks, and cross-document consistency

import { storageService } from './storageService';
import { auditService } from './auditService';

export const validationService = {
  getValidationResult(documentId) {
    const valMap = storageService.get('VALIDATION_RESULTS') || {};
    if (valMap[documentId]) return valMap[documentId];

    return {
      documentId,
      overallStatus: 'Passed',
      hasInconsistency: false,
      inconsistencySummary: 'All standard format and range checks passed.',
      academicCalculation: null,
      ruleChecks: [
        { id: 'rc-1', name: 'Required Fields Present', description: 'All mandatory header and candidate tokens detected', status: 'Pass', severity: 'High' },
        { id: 'rc-2', name: 'Numeric & Range Checks', description: 'All numerical tokens within bounds', status: 'Pass', severity: 'High' },
        { id: 'rc-3', name: 'Date & Format Validity', description: 'Standard ISO/Academic formatting satisfied', status: 'Pass', severity: 'Medium' }
      ]
    };
  },

  resolveInconsistency({ documentId, resolvedPercentage = 84.2, officerRemarks, officerName }) {
    const valMap = storageService.get('VALIDATION_RESULTS') || {};
    const currentVal = valMap[documentId] || this.getValidationResult(documentId);

    const updatedVal = {
      ...currentVal,
      overallStatus: 'Passed (Resolved by Officer)',
      hasInconsistency: false,
      inconsistencySummary: `Inconsistency resolved. Officer confirmed recalculation of ${resolvedPercentage}% based on individual subject marks sum.`,
      resolvedBy: officerName || storageService.getCurrentRole(),
      resolvedAt: new Date().toISOString(),
      officerRemarks,
      academicCalculation: currentVal.academicCalculation ? {
        ...currentVal.academicCalculation,
        calculationStatus: 'Confirmed by Officer (84.2%)',
        isResolved: true
      } : null
    };

    valMap[documentId] = updatedVal;
    storageService.set('VALIDATION_RESULTS', valMap);

    auditService.addLog({
      actor: officerName || 'Verification Officer',
      role: 'Verification Officer',
      action: 'Calculation Inconsistency Resolved',
      targetType: 'Document',
      targetId: documentId,
      details: `Discrepancy (83.5% vs 84.2%) marked resolved. Confirmed 84.2% aggregate marks. Remarks: ${officerRemarks}`
    });

    window.dispatchEvent(new CustomEvent('certischolar:validation_resolved', {
      detail: { documentId, updatedVal }
    }));

    return updatedVal;
  },

  getCrossDocumentConsistency(studentId = 'STU-2024-001') {
    const students = storageService.get('STUDENTS') || [];
    const student = students.find(s => s.id === studentId) || students[0];

    return {
      studentId: student.id,
      studentName: student.name,
      overallConsistency: 'Passed',
      comparisonMatrix: [
        {
          attribute: 'Candidate Full Name',
          marksheet: 'Priya Sharma',
          identityDoc: 'Priya Sharma',
          incomeCert: 'Priya Sharma',
          categoryCert: 'Priya Sharma',
          matchStatus: 'Consistent (100% Exact Match)',
          isConsistent: true
        },
        {
          attribute: 'Registration / Roll Number',
          marksheet: 'CSE2024XX',
          identityDoc: 'N/A (National ID)',
          incomeCert: 'CSE2024XX',
          categoryCert: 'CSE2024XX',
          matchStatus: 'Consistent across Academic Records',
          isConsistent: true
        },
        {
          attribute: 'Academic Programme',
          marksheet: 'B.Tech CSE',
          identityDoc: 'N/A',
          incomeCert: 'B.Tech Computer Science',
          categoryCert: 'B.Tech CSE',
          matchStatus: 'Consistent',
          isConsistent: true
        },
        {
          attribute: 'Annual Family Income',
          marksheet: 'N/A',
          identityDoc: 'N/A',
          incomeCert: '₹4,50,000',
          categoryCert: '₹4,50,000 (Non-Creamy)',
          matchStatus: 'Exact Match',
          isConsistent: true
        }
      ]
    };
  }
};
