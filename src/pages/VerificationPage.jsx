// src/pages/VerificationPage.jsx
// Verification center with queue, provider connectivity, and simulated registry matching

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { verificationService } from '../services/verificationService';
import { StatusBadge } from '../components/common/StatusBadge';
import { SimulatedVerificationModal } from '../components/common/SimulatedVerificationModal';
import { 
  ShieldCheck, 
  Server, 
  Search, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Sparkles,
  AlertTriangle,
  Cpu,
  Lock
} from 'lucide-react';

export const VerificationPage = () => {
  const { documents, addToast } = useApp();
  const navigate = useNavigate();
  const [selectedDocId, setSelectedDocId] = useState('DOC-2026-001');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');

  const verDoc = documents.find(d => d.id === selectedDocId) || documents[0];
  const verResult = verificationService.getVerificationResult(verDoc.id);

  const pendingDocs = documents.filter(d => d.verificationStatus.includes('Pending'));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>VERIFICATION GATEWAY</span>
            <span>•</span>
            <span>SIMULATED REGISTRY INTEGRATION</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Authorised Document Verification</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Cross-referencing candidate tokens with simulated institutional ledgers and cryptographic hashes.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-mono font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Simulated Provider Connected</span>
          </span>
        </div>
      </div>

      {/* Prototype Scope Banner */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-start space-x-3 text-xs text-blue-950">
        <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Prototype Positioning Notice:</span>
          <p className="text-[11px] text-blue-900 mt-0.5 leading-relaxed">
            "This demonstration uses simulated verification responses and mock institutional data. Production implementation can connect the same workflow to authorised state credential registries, examination boards, and trusted verification providers."
          </p>
        </div>
      </div>

      {/* Verification Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Verification Queue Table (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Verification Queue</h3>
              <p className="text-slate-500 text-[11px]">Select a document to inspect provider response</p>
            </div>
            <span className="font-mono text-slate-400 text-[10px]">{documents.length} Records</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <th className="p-2.5 pl-3">Document</th>
                  <th className="p-2.5">Candidate</th>
                  <th className="p-2.5">Verification Status</th>
                  <th className="p-2.5 pr-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800 font-sans">
                {documents.slice(0, 8).map((d) => {
                  const isSelected = d.id === selectedDocId;

                  return (
                    <tr 
                      key={d.id}
                      onClick={() => setSelectedDocId(d.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-brand-50/80 font-semibold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-2.5 pl-3">
                        <div className="text-slate-900 font-medium">{d.title}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{d.documentType}</div>
                      </td>
                      <td className="p-2.5">
                        <div>{d.studentName}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{d.registrationNo}</div>
                      </td>
                      <td className="p-2.5">
                        <StatusBadge status={d.verificationStatus} size="sm" />
                      </td>
                      <td className="p-2.5 pr-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDocId(d.id);
                            setIsModalOpen(true);
                          }}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-[11px] font-semibold inline-flex items-center space-x-1"
                        >
                          <Server className="w-3 h-3 mr-0.5" />
                          <span>Verify</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Active Verification Response Inspector (5 cols) */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-sm">Active Provider Payload</h3>
              <StatusBadge status={verDoc.verificationStatus} size="sm" />
            </div>

            <div className="p-4 bg-slate-900 text-slate-200 rounded-xl space-y-2 font-mono text-[11px]">
              <div className="flex justify-between text-emerald-400 font-bold border-b border-slate-800 pb-1">
                <span>SIMULATED REGISTRY MATCH (200 OK)</span>
                <span>NIAT-2026-X99</span>
              </div>
              <div className="space-y-1 pt-1">
                <div>Candidate: <span className="text-white">{verDoc.studentName}</span></div>
                <div>Registration: <span className="text-white font-mono">{verDoc.registrationNo}</span></div>
                <div>Aggregate Marks: <span className="text-emerald-300 font-bold">421 / 500 (84.2%)</span></div>
                <div>Authority: <span className="text-slate-300">Controller of Examinations</span></div>
                <div className="text-slate-400 truncate">SHA-256: {verResult.credentialHash}</div>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold flex items-center justify-center space-x-2 shadow-xs"
            >
              <Server className="w-4 h-4" />
              <span>Simulate Live Gateway Request</span>
            </button>
          </div>
        </div>
      </div>

      {/* Verification Modal */}
      <SimulatedVerificationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        documentId={verDoc.id}
        studentName={verDoc.studentName}
        registrationNo={verDoc.registrationNo}
      />
    </div>
  );
};
