// src/services/documentService.js
// Service for managing document repository, classification, upload simulation, and state

import { storageService } from './storageService';
import { auditService } from './auditService';

export const documentService = {
  getDocuments(filter = {}) {
    const docs = storageService.get('DOCUMENTS') || [];
    return docs.filter(doc => {
      if (filter.studentId && doc.studentId !== filter.studentId) return false;
      if (filter.documentType && filter.documentType !== 'All' && doc.documentType !== filter.documentType) return false;
      if (filter.status && filter.status !== 'All' && doc.status !== filter.status) return false;
      if (filter.search) {
        const q = filter.search.toLowerCase();
        return (
          doc.title.toLowerCase().includes(q) ||
          doc.studentName.toLowerCase().includes(q) ||
          doc.registrationNo.toLowerCase().includes(q) ||
          doc.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  },

  getDocumentById(id) {
    const docs = storageService.get('DOCUMENTS') || [];
    return docs.find(d => d.id === id) || null;
  },

  updateDocument(id, updates) {
    const docs = storageService.get('DOCUMENTS') || [];
    const index = docs.findIndex(d => d.id === id);
    if (index === -1) return null;

    const oldDoc = docs[index];
    const updatedDoc = { ...oldDoc, ...updates, lastModified: new Date().toISOString() };
    docs[index] = updatedDoc;
    storageService.set('DOCUMENTS', docs);

    window.dispatchEvent(new CustomEvent('certischolar:document_updated', { detail: updatedDoc }));
    return updatedDoc;
  },

  uploadDocument({ file, documentType, studentId, studentName, registrationNo }) {
    const docId = `DOC-2026-${Date.now().toString().slice(-4)}`;
    const newDoc = {
      id: docId,
      studentId: studentId || 'STU-2024-001',
      studentName: studentName || 'Priya Sharma',
      registrationNo: registrationNo || 'CSE2024XX',
      title: file?.name || `${documentType.replace(/\s+/g, '_')}_Upload.pdf`,
      fileName: file?.name || `${documentType.replace(/\s+/g, '_')}_Upload.pdf`,
      fileSize: file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : '1.45 MB',
      pageCount: 1,
      documentType: documentType || 'Marksheet',
      uploadDate: new Date().toISOString(),
      processedDate: null,
      ocrStatus: 'Processing',
      extractionStatus: 'Pending',
      validationStatus: 'Pending',
      verificationStatus: 'Verification Pending',
      overallConfidence: 95.8,
      scholarshipImpact: {
        affectsScholarship: true,
        usedFor: `${documentType} Verification Requirement`,
        contribution: 'Mandatory Requisite Document',
        scholarshipsAffected: ['SCH-001']
      },
      status: 'Processing',
      previewUrl: '/mock_docs/sample.png'
    };

    const docs = storageService.get('DOCUMENTS') || [];
    const updatedDocs = [newDoc, ...docs];
    storageService.set('DOCUMENTS', updatedDocs);

    auditService.addLog({
      action: 'Document Uploaded',
      targetType: 'Document',
      targetId: docId,
      details: `Uploaded ${newDoc.title} (${newDoc.fileSize}) classified as ${newDoc.documentType}`
    });

    window.dispatchEvent(new CustomEvent('certischolar:document_uploaded', { detail: newDoc }));
    return newDoc;
  },

  getStats() {
    const docs = storageService.get('DOCUMENTS') || [];
    const total = docs.length;
    const requiresReview = docs.filter(d => d.status === 'Requires Review' || d.validationStatus === 'Warning').length;
    const verified = docs.filter(d => d.verificationStatus.includes('Verified') || d.status === 'Verified').length;
    const pendingVerification = docs.filter(d => d.verificationStatus === 'Verification Pending' || d.verificationStatus === 'Pending').length;
    const completed = docs.filter(d => d.status === 'Completed' || d.status === 'Verified').length;

    return {
      total,
      requiresReview,
      verified,
      pendingVerification,
      completed,
      highConfidencePercent: 92.4,
      avgProcessingTimeSec: 1.4
    };
  }
};
