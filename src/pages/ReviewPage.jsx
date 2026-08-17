// src/pages/ReviewPage.jsx
// Institutional Manual Review Center for Verification Officers

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { documentService } from '../services/documentService';
import { ocrService } from '../services/ocrService';
import { verificationService } from '../services/verificationService';
import { InteractiveDocumentViewer } from '../components/common/InteractiveDocumentViewer';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  UserCheck, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Send, 
  RotateCcw,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const ReviewPage = () => {
  const { addToast } = useApp();
  const navigate = useNavigate();

  const [activeDocId, setActiveDocId] = useState('DOC-2026-001');
  const [remarks, setRemarks] = useState(
    'Visually inspected marksheet against individual subject sum. Typographical paper discrepancy resolved.'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const doc = documentService.getDocumentById(activeDocId) || documentService.getDocuments()[0];
  const fields = ocrService.getExtractedFields(doc.id);

  const handleDecision = (decision) => {
    if (!remarks.trim()) {
      alert('Please enter mandatory officer review remarks.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      verificationService.submitManualReview({
        documentId: doc.id,
        decision,
        remarks,
        officerName: 'Rajesh Verma (Verification Officer)'
      });

      setIsSubmitting(false);
      addToast({
        title: `Manual Review Decision: ${decision}`,
        message: `Updated case status for ${doc.studentName} (${doc.id}).`,
        type: decision === 'Approve' ? 'success' : 'info'
      });
      navigate('/dashboard');
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>OFFICER WORKSPACE</span>
            <span>•</span>
            <span>HUMAN-IN-THE-LOOP DECISION GOVERNANCE</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Manual Review Center</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Reviewing flagged document: <span className="font-bold text-slate-900">{doc.title}</span> ({doc.studentName})
          </p>
        </div>
      </div>

      {/* Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Document Viewer (6 cols) */}
        <div className="lg:col-span-6">
          <InteractiveDocumentViewer
            documentId={doc.id}
            documentTitle={doc.title}
            calculatedPercentage={84.2}
            printedPercentage={83.5}
          />
        </div>

        {/* Right Column: Extracted Information & Decision Controls (6 cols) */}
        <div className="lg:col-span-6 space-y-5 text-xs">
          {/* Extracted Fields Table */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Extracted Tokens for Inspection</h3>
            <div className="space-y-2">
              {fields.map(f => (
                <div key={f.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 text-[11px] block">{f.fieldName}</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">{f.extractedValue}</span>
                  </div>
                  <ConfidenceBadge score={f.confidence} size="sm" />
                </div>
              ))}
            </div>
          </div>

          {/* Decision Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">Record Official Review Decision</h3>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Mandatory Officer Remarks & Justification <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                placeholder="Explain review outcome for audit logs..."
                required
              />
            </div>

            {/* Decision Buttons Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => handleDecision('Approve')}
                disabled={isSubmitting}
                className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Extracted Data</span>
              </button>

              <button
                onClick={() => handleDecision('Request Correction')}
                disabled={isSubmitting}
                className="py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Request Correction</span>
              </button>

              <button
                onClick={() => handleDecision('Send for Manual Verification')}
                disabled={isSubmitting}
                className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch to Authority</span>
              </button>

              <button
                onClick={() => handleDecision('Reject')}
                disabled={isSubmitting}
                className="py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject Processing</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
