// src/pages/UploadPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { documentService } from '../services/documentService';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  AlertTriangle, 
  ShieldCheck, 
  Layers,
  FileCheck
} from 'lucide-react';

export const UploadPage = () => {
  const { activeStudent, addToast } = useApp();
  const navigate = useNavigate();

  const [documentType, setDocumentType] = useState('Marksheet');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [processedDoc, setProcessedDoc] = useState(null);

  const steps = [
    { title: 'Uploading Document...', desc: 'Transferring file payload to secure ingest buffer' },
    { title: 'Document Received & Checksum Verified', desc: 'SHA-256 hash calculated and stored' },
    { title: 'AI Document Classification', desc: 'Classifying document structure (98% Marksheet match)' },
    { title: 'Optical Character Recognition (OCR)', desc: 'Processing 247 text regions with layout analysis' },
    { title: 'Candidate Field Extraction', desc: 'Extracting student name, registration, subjects, and marks' },
    { title: 'Arithmetic Consistency Validation', desc: 'Comparing sum (421/500 = 84.2%) with printed 83.5%' },
    { title: 'Ready for Institutional Review', desc: 'Ingestion complete with explainability flags attached' }
  ];

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleStartUpload = () => {
    setIsProcessing(true);
    setCurrentStepIndex(0);

    // Simulate multi-stage progression
    const interval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          const doc = documentService.uploadDocument({
            file: selectedFile,
            documentType,
            studentId: activeStudent?.id || 'STU-2024-001',
            studentName: activeStudent?.name || 'Priya Sharma',
            registrationNo: activeStudent?.registrationNo || 'CSE2024XX'
          });
          setProcessedDoc(doc);
          setIsProcessing(false);
          addToast({
            title: 'Document Processed & Flagged',
            message: 'OCR extracted 32 fields. Arithmetic validation flagged percentage discrepancy for review.',
            type: 'warning'
          });
          return prev;
        }
      });
    }, 450);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
          <span>INTAKE PIPELINE</span>
          <span>•</span>
          <span>CANDIDATE: {activeStudent?.name} ({activeStudent?.registrationNo})</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Document Upload Center</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Submit academic marksheets, identification records, or category certificates for AI-assisted parsing.
        </p>
      </div>

      {!isProcessing && !processedDoc && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          {/* Document Type Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Select Document Classification Type <span className="text-rose-500">*</span>
            </label>
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="Marksheet">Semester Marksheet (e.g. BTech_Marksheet_2026.pdf)</option>
              <option value="Identity Document">National Identity Card / Aadhaar</option>
              <option value="Income Certificate">Family Annual Income Certificate</option>
              <option value="Category Certificate">Caste / Reservation Category Certificate</option>
              <option value="Bonafide Certificate">Institutional Enrollment Bonafide</option>
            </select>
          </div>

          {/* Drag & Drop Box */}
          <div className="border-2 border-dashed border-slate-300 hover:border-brand-500 rounded-2xl p-10 text-center bg-slate-50/60 transition-all cursor-pointer">
            <input
              type="file"
              id="file-upload"
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg"
            />
            <label htmlFor="file-upload" className="cursor-pointer space-y-3 block">
              <div className="w-14 h-14 mx-auto rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 shadow-xs">
                <UploadCloud className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  {selectedFile ? selectedFile.name : 'Click to browse or drag & drop certificate here'}
                </p>
                <p className="text-xs text-slate-500">
                  Supports PDF, JPEG, or PNG formats up to 10 MB
                </p>
              </div>
              {selectedFile && (
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-xs font-mono font-semibold">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Ready: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</span>
                </div>
              )}
            </label>
          </div>

          {/* Upload Action */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="text-[11px] text-slate-400 font-mono">
              Demo sample default: BTech_Marksheet_2026.pdf
            </div>
            <button
              onClick={handleStartUpload}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
            >
              <Cpu className="w-4 h-4" />
              <span>Simulate Upload & OCR Processing</span>
            </button>
          </div>
        </div>
      )}

      {/* In-Flight Multi-Stage Processing Visualizer */}
      {isProcessing && (
        <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-brand-600 rounded-xl text-white animate-spin">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                AI Document Processing Pipeline in Progress
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Executing real-time simulated layout detection & arithmetic verification
              </p>
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="space-y-3">
            {steps.map((st, idx) => {
              const isCurrent = idx === currentStepIndex;
              const isDone = idx < currentStepIndex;

              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-brand-950/80 border-brand-500 text-white ring-1 ring-brand-500'
                      : isDone
                      ? 'bg-slate-800/60 border-slate-700 text-slate-300'
                      : 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isDone ? 'bg-emerald-500 text-white' : isCurrent ? 'bg-brand-500 text-white animate-pulse' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {isDone ? '✓' : idx + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200">{st.title}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{st.desc}</div>
                    </div>
                  </div>

                  {isCurrent && (
                    <span className="text-[10px] font-mono text-brand-300 animate-pulse">
                      PROCESSING...
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Completed Ingestion Result */}
      {!isProcessing && processedDoc && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg space-y-6 animate-in zoom-in-95 duration-200 text-xs">
          <div className="flex items-center space-x-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h3 className="font-bold text-sm">Document Classification & OCR Extraction Completed</h3>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                Successfully identified as Marksheet (98% confidence). Extracted 32 candidate tokens.
              </p>
            </div>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start space-x-3 text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-xs">Arithmetic Discrepancy Flagged for Review:</span>
              <p className="text-[11px] text-amber-900 mt-0.5 leading-relaxed">
                Calculated subject sum (421/500 = 84.2%) differs from printed paper mark (83.5%). The case has been routed to the Verification Officer queue for confirmation.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              onClick={() => {
                setProcessedDoc(null);
                setSelectedFile(null);
              }}
              className="px-4 py-2.5 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50"
            >
              Upload Another
            </button>
            <button
              onClick={() => navigate('/documents/DOC-2026-001')}
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold flex items-center space-x-2 shadow-sm"
            >
              <span>Inspect Document Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
