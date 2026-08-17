// src/components/common/SimulatedVerificationModal.jsx
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  X, 
  CheckCircle2, 
  Server, 
  Key, 
  Cpu, 
  Lock,
  ArrowRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { verificationService } from '../../services/verificationService';
import { useApp } from '../../context/AppContext';

export const SimulatedVerificationModal = ({
  isOpen,
  onClose,
  documentId = 'DOC-2026-001',
  studentName = 'Priya Sharma',
  registrationNo = 'CSE2024XX',
  onVerified = () => {}
}) => {
  const { addToast } = useApp();
  const [step, setStep] = useState('idle'); // 'idle' | 'querying' | 'verifying_hash' | 'completed'
  const [verificationResult, setVerificationResult] = useState(null);

  if (!isOpen) return null;

  const handleStartVerification = async () => {
    setStep('querying');
    
    // Simulating sequence
    setTimeout(() => {
      setStep('verifying_hash');
    }, 600);

    setTimeout(async () => {
      const res = await verificationService.triggerSimulatedVerification({
        documentId,
        providerType: 'Simulated University Credential Registry',
        officerName: 'Automated Gateway Verification Worker'
      });
      setVerificationResult(res);
      setStep('completed');
      addToast({
        title: 'Simulated Verification Response Received',
        message: 'Matched central ledger record NIAT-2026-X99. Status: Verified.',
        type: 'success'
      });
      onVerified(res);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-emerald-600 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Simulated Authorised Provider Verification</h3>
              <p className="text-xs text-slate-400">Institutional Credential Registry Lookup</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          {/* Disclaimer Banner */}
          <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg flex items-start space-x-2.5 text-blue-900">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Prototype Verification: </span>
              This demonstration uses a simulated university credential registry. Production implementation can connect the same workflow to authorised state/national verification APIs.
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Document ID:</span>
              <span className="font-mono font-semibold text-slate-900">{documentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Candidate:</span>
              <span className="font-semibold text-slate-900">{studentName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Registration Number:</span>
              <span className="font-mono font-semibold text-slate-900">{registrationNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Target Provider:</span>
              <span className="font-semibold text-brand-700">Simulated University Central Registry</span>
            </div>
          </div>

          {step === 'idle' && (
            <div className="py-3 text-center">
              <p className="text-slate-600 mb-4">
                Click below to dispatch simulated API query to verify marks and credential hash against the issuing authority ledger.
              </p>
              <button
                onClick={handleStartVerification}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 shadow-sm"
              >
                <Server className="w-4 h-4" />
                <span>Execute Simulated Provider Check</span>
              </button>
            </div>
          )}

          {(step === 'querying' || step === 'verifying_hash') && (
            <div className="p-6 text-center space-y-3 bg-slate-50 border border-slate-200 rounded-lg animate-pulse">
              <div className="w-10 h-10 mx-auto rounded-full bg-brand-100 flex items-center justify-center text-brand-600 animate-spin">
                <Cpu className="w-6 h-6" />
              </div>
              <p className="font-semibold text-slate-900">
                {step === 'querying' ? 'Connecting to Simulated University Registry...' : 'Validating Cryptographic Credential Hash...'}
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                Payload SHA-256: 8f4b23c91d8e77a112f45a0b73c49e22...
              </p>
            </div>
          )}

          {step === 'completed' && (
            <div className="space-y-3 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center space-x-2.5 text-emerald-900 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Simulated Verification Supported — Verified Record Matched</span>
              </div>

              <div className="p-3 bg-slate-900 text-slate-200 rounded-lg font-mono text-[11px] space-y-1">
                <div className="text-emerald-400 font-bold">API Response (200 OK):</div>
                <div>Status: "Simulated Verification Supported"</div>
                <div>Record ID: "NIAT-2026-X99-VERIFIED"</div>
                <div>Official Percentage: 84.2% (Matches 421/500 sum)</div>
                <div>Issuing Authority: "Controller of Examinations"</div>
                <div>Hash: "sha256:8f4b23c91d8e77a112f45a0b73c4..."</div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold"
              >
                Close & Proceed to Scholarship Evaluation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
