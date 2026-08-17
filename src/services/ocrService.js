// src/services/ocrService.js
// Service for OCR bounding boxes, text regions, extracted fields, and officer corrections

import { storageService } from './storageService';
import { auditService } from './auditService';

export const ocrService = {
  getOCRResult(documentId) {
    const ocrMap = storageService.get('OCR_RESULTS') || {};
    if (ocrMap[documentId]) return ocrMap[documentId];

    // Fallback dynamic generator for newly uploaded or unmapped documents
    return {
      documentId,
      documentTitle: 'Processed Document',
      totalPages: 1,
      totalTextRegions: 184,
      detectedFieldsCount: 24,
      meanConfidence: 96.2,
      processingDurationMs: 1150,
      engine: 'Institutional Document OCR v4.2 (Simulated)',
      pages: [
        {
          pageNumber: 1,
          width: 800,
          height: 1100,
          regions: [
            { id: 'reg-1', label: 'Student Name', text: 'Priya Sharma', confidence: 99.2, bbox: { x: 180, y: 160, w: 220, h: 26 }, status: 'Verified' },
            { id: 'reg-2', label: 'Registration Number', text: 'CSE2024XX', confidence: 98.4, bbox: { x: 520, y: 160, w: 180, h: 26 }, status: 'Verified' },
            { id: 'reg-3', label: 'Aggregate Marks', text: '421 / 500', confidence: 97.0, bbox: { x: 500, y: 560, w: 180, h: 26 }, status: 'Verified' },
            { id: 'reg-4', label: 'Percentage', text: '84.2%', confidence: 94.0, bbox: { x: 500, y: 600, w: 140, h: 26 }, status: 'Requires Review' }
          ]
        }
      ]
    };
  },

  getExtractedFields(documentId) {
    const fieldsMap = storageService.get('EXTRACTED_FIELDS') || {};
    if (fieldsMap[documentId]) return fieldsMap[documentId];

    // Generic fallback fields
    return [
      { id: 'f-gen-1', fieldKey: 'studentName', fieldName: 'Student Name', extractedValue: 'Priya Sharma', normalizedValue: 'PRIYA SHARMA', confidence: 99.2, confidenceLevel: 'High', status: 'Verified', isEditable: true, originalValue: 'Priya Sharma', isCorrected: false, history: [] },
      { id: 'f-gen-2', fieldKey: 'registrationNo', fieldName: 'Registration Number', extractedValue: 'CSE2024XX', normalizedValue: 'CSE2024XX', confidence: 98.4, confidenceLevel: 'High', status: 'Verified', isEditable: true, originalValue: 'CSE2024XX', isCorrected: false, history: [] },
      { id: 'f-gen-3', fieldKey: 'percentage', fieldName: 'Aggregate Percentage', extractedValue: '84.2%', normalizedValue: '84.2', confidence: 94.0, confidenceLevel: 'Medium', status: 'Verified', isEditable: true, originalValue: '83.5%', isCorrected: false, history: [] }
    ];
  },

  updateExtractedField({ documentId, fieldId, newValue, officerName, reason }) {
    const fieldsMap = storageService.get('EXTRACTED_FIELDS') || {};
    const docFields = fieldsMap[documentId] || this.getExtractedFields(documentId);
    
    const fieldIndex = docFields.findIndex(f => f.id === fieldId || f.fieldKey === fieldId);
    if (fieldIndex === -1) return null;

    const currentField = docFields[fieldIndex];
    const previousValue = currentField.extractedValue;

    const updatedField = {
      ...currentField,
      extractedValue: newValue,
      normalizedValue: String(newValue).toUpperCase().trim(),
      isCorrected: true,
      status: 'Corrected & Confirmed',
      correctionReason: reason,
      correctedBy: officerName || storageService.getCurrentRole(),
      correctedAt: new Date().toISOString(),
      history: [
        ...(currentField.history || []),
        {
          timestamp: new Date().toISOString(),
          previousValue,
          newValue,
          officer: officerName || storageService.getCurrentRole(),
          reason
        }
      ]
    };

    docFields[fieldIndex] = updatedField;
    fieldsMap[documentId] = docFields;
    storageService.set('EXTRACTED_FIELDS', fieldsMap);

    // Audit log entry with diff
    auditService.addLog({
      actor: officerName || 'Verification Officer',
      role: 'Verification Officer',
      action: 'Extracted Field Corrected',
      targetType: 'Field',
      targetId: `${documentId}:${currentField.fieldKey}`,
      details: `Field '${currentField.fieldName}' corrected from "${previousValue}" to "${newValue}". Reason: ${reason}`,
      diff: {
        field: currentField.fieldName,
        before: previousValue,
        after: newValue,
        reason
      }
    });

    // Notify listeners
    window.dispatchEvent(new CustomEvent('certischolar:field_corrected', {
      detail: { documentId, fieldId, previousValue, newValue, updatedField }
    }));

    return updatedField;
  }
};
