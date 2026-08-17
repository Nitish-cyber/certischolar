// src/components/common/FieldCorrectionModal.jsx
import React, { useState } from 'react';
import { 
  Edit3, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  History,
  FileCheck
} from 'lucide-react';
import { ocrService } from '../../services/ocrService';
import { validationService } from '../../services/validationService';
import { useApp } from '../../context/AppContext';

export const FieldCorrectionModal = ({
  isOpen,
  onClose,
  documentId = 'DOC-2026-001',
  field = null,
  onSaved = () => {}
}) => {
  const { addToast } = useApp();
  const [newValue, setNewValue] = useState(field?.extractedValue || '84.2%');
  const [reason, setReason] = useState(
    'Printed value visually confirmed against subject marks sum (421/500 = 84.2%); verified typographical discrepancy on paper.'
  );
  const [officerName, setOfficerName] = useState('Rajesh Verma (Verification Officer)');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !field) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert('Please provide a mandatory reason for the field correction.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      // 1. Update OCR extracted field
      ocrService.updateExtractedField({
        documentId,
        fieldId: field.id || field.fieldKey,
        newValue,
        officerName,
        reason
      });

      // 2. If the field is percentage or marks, resolve the validation inconsistency
      if (field.fieldKey === 'percentage' || field.fieldKey === 'totalMarks') {
        validationService.resolveInconsistency({
          documentId,
          resolvedPercentage: parseFloat(newValue) || 84.2,
          officerRemarks: reason,
          officerName
        });
      }

      setIsSubmitting(false);
      addToast({
        title: 'Extracted Field Corrected & Confirmed',
        message: `Updated '${field.fieldName}' to "${newValue}". Arithmetic check & audit trail updated.`,
        type: 'success'
      });
      onSaved();
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-brand-600 rounded-lg">
              <Edit3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Correct Extracted Field</h3>
              <p className="text-xs text-slate-400">Institutional Review & Verification Override</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg flex items-start space-x-2.5 text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Audit Warning: </span>
              All manual adjustments are permanently recorded in the immutable audit trail with officer ID and justification.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block mb-1">Field Name</span>
              <span className="font-semibold text-slate-900 text-sm">{field.fieldName}</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block mb-1">Original Extracted Value</span>
              <span className="font-mono font-bold text-slate-700 text-sm line-through">
                {field.extractedValue || field.originalValue}
              </span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              Corrected / Confirmed Value <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="e.g. 84.2%"
              required
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Calculated sum of 5 subjects (421 / 500) gives 84.2%.
            </p>
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              Authorised Officer Identity
            </label>
            <input
              type="text"
              value={officerName}
              onChange={(e) => setOfficerName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              Mandatory Justification / Review Reason <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
              placeholder="Explain the rationale for overriding the OCR extracted token..."
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold flex items-center space-x-1.5 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving Correction...' : 'Confirm & Recalculate'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
