// src/pages/DocumentDetailPage.jsx
// Flagship document detail workspace combining interactive document viewer with OCR fields, arithmetic check, and verification

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { documentService } from '../services/documentService';
import { ocrService } from '../services/ocrService';
import { validationService } from '../services/validationService';
import { verificationService } from '../services/verificationService';
import { InteractiveDocumentViewer } from '../components/common/InteractiveDocumentViewer';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { EvidenceChain } from '../components/common/EvidenceChain';
import { FieldCorrectionModal } from '../components/common/FieldCorrectionModal';
import { SimulatedVerificationModal } from '../components/common/SimulatedVerificationModal';
import { 
  FileText, 
  Edit3, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Award, 
  History, 
  ArrowRight, 
  Sparkles, 
  QrCode, 
  Server,
  Layers,
  Scale,
  FileCheck
} from 'lucide-react';

export const DocumentDetailPage = () => {
  const { id = 'DOC-2026-001' } = useParams();
  const { addToast } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('fields'); // 'fields' | 'calculation' | 'crossCheck' | 'verification' | 'scholarship' | 'audit'
  const [activeFieldKey, setActiveFieldKey] = useState(null);
  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState(false);
  const [selectedCorrectionField, setSelectedCorrectionField] = useState(null);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  const doc = documentService.getDocumentById(id) || documentService.getDocuments()[0];
  const fields = ocrService.getExtractedFields(doc.id);
  const validation = validationService.getValidationResult(doc.id);
  const verification = verificationService.getVerificationResult(doc.id);
  const crossConsistency = validationService.getCrossDocumentConsistency(doc.studentId);

  const isResolved = validation.overallStatus.includes('Resolved') || validation.overallStatus.includes('Passed');

  const handleOpenCorrection = (field) => {
    setSelectedCorrectionField(field);
    setIsCorrectionModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span className="font-bold text-brand-700">{doc.id}</span>
            <span>•</span>
            <span>{doc.documentType}</span>
            <span>•</span>
            <span>UPLOADED: 12 AUG 2026</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1 flex items-center space-x-2">
            <span>{doc.title}</span>
            <span className="text-slate-400 font-normal">— {doc.studentName}</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Registration: <span className="font-mono font-semibold text-slate-700">{doc.registrationNo}</span> • Mean Extraction Confidence: <span className="font-mono font-bold text-emerald-700">{doc.overallConfidence}%</span>
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <StatusBadge status={doc.status} size="lg" />
          <button
            onClick={() => setIsVerificationModalOpen(true)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-xs"
          >
            <Server className="w-3.5 h-3.5" />
            <span>Simulated Verify</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid: Left Document Viewer, Right Workspace Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Document Viewer (7 cols) */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col">
          <div className="sticky top-6">
            <InteractiveDocumentViewer
              documentId={doc.id}
              documentTitle={doc.title}
              activeFieldKey={activeFieldKey}
              onSelectField={(fieldKey) => {
                setActiveFieldKey(fieldKey);
                setActiveTab('fields');
              }}
              calculatedPercentage={84.2}
              printedPercentage={83.5}
              isResolved={isResolved}
            />
          </div>
        </div>

        {/* Right Column: Tabbed Intelligence & Review Panel (5 cols) */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col space-y-4">
          {/* Tabs Header */}
          <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center space-x-1 overflow-x-auto text-xs">
            {[
              { id: 'fields', label: 'Extracted Fields', icon: <Layers className="w-3.5 h-3.5" /> },
              { id: 'calculation', label: 'Academic Check', icon: <Scale className="w-3.5 h-3.5" />, badge: !isResolved ? '84.2%' : null },
              { id: 'crossCheck', label: 'Cross-Check', icon: <FileCheck className="w-3.5 h-3.5" /> },
              { id: 'verification', label: 'Verification', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
              { id: 'scholarship', label: 'Impact', icon: <Award className="w-3.5 h-3.5" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
                  activeTab === tab.id
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="text-[10px] font-mono px-1 py-0.2 bg-amber-400 text-slate-900 rounded font-bold">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab 1: Extracted Fields Table */}
          {activeTab === 'fields' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Extracted Candidate Tokens</h3>
                  <p className="text-slate-500 text-[11px]">Hover any row to illuminate OCR region on document preview</p>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">{fields.length} Detected Tokens</span>
              </div>

              <div className="space-y-2">
                {fields.map((f) => {
                  const isHighlighted = activeFieldKey === f.fieldKey;
                  const isFlagged = f.fieldKey === 'percentage' && !isResolved;

                  return (
                    <div
                      key={f.id}
                      onMouseEnter={() => setActiveFieldKey(f.fieldKey)}
                      onMouseLeave={() => setActiveFieldKey(null)}
                      className={`p-3 rounded-xl border transition-all ${
                        isHighlighted
                          ? 'bg-brand-50 border-brand-300 ring-1 ring-brand-400'
                          : isFlagged
                          ? 'bg-amber-50/80 border-amber-300'
                          : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-slate-500 text-[11px] block">{f.fieldName}</span>
                          <div className="flex items-center space-x-2 mt-0.5">
                            <span className="font-bold text-slate-900 font-mono text-sm">
                              {f.extractedValue}
                            </span>
                            {f.isCorrected && (
                              <span className="text-[10px] font-mono px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded font-semibold">
                                Corrected by Officer
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <ConfidenceBadge score={f.confidence} size="sm" />
                          {f.isEditable && (
                            <button
                              onClick={() => handleOpenCorrection(f)}
                              className="p-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg shadow-2xs"
                              title="Authorised field correction"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {isFlagged && (
                        <div className="mt-2 pt-2 border-t border-amber-200 flex items-center justify-between text-[11px] text-amber-800">
                          <span className="flex items-center">
                            <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-600" />
                            Calculated sum yields 84.2% (Diff: 0.7%)
                          </span>
                          <button
                            onClick={() => handleOpenCorrection(f)}
                            className="font-bold text-brand-700 hover:underline"
                          >
                            Correct Value →
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Academic Calculation Verification (Section 21) */}
          {activeTab === 'calculation' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center">
                  <Scale className="w-4 h-4 mr-1.5 text-brand-600" />
                  Academic Calculation & Marks Recalculation
                </h3>
                <p className="text-slate-500 text-[11px]">
                  Automatic arithmetic verification of individual subject scores against printed aggregate.
                </p>
              </div>

              {/* Subject Breakdown Table */}
              <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-2">Subject Code</th>
                    <th className="p-2">Max Marks</th>
                    <th className="p-2 text-right">Obtained Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {validation.academicCalculation?.subjects.map((sub, idx) => (
                    <tr key={idx}>
                      <td className="p-2 font-semibold text-slate-800">{sub.code} — {sub.name}</td>
                      <td className="p-2 text-slate-500">100</td>
                      <td className="p-2 font-bold text-slate-900 text-right">{sub.obtainedMarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Comparison Box */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 font-mono text-xs">
                <div className="flex justify-between text-slate-700">
                  <span>Arithmetic Sum of Subjects:</span>
                  <span className="font-bold text-slate-900">421 / 500</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Recalculated True Percentage:</span>
                  <span className="font-extrabold text-emerald-700 text-sm">84.20%</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Printed Percentage on Paper:</span>
                  <span className="font-bold text-slate-900">83.50%</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-amber-800">Typographical Difference:</span>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold">
                    +0.70 Percentage Points
                  </span>
                </div>
              </div>

              {/* Resolution Action */}
              {!isResolved ? (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-amber-950">
                  <div className="flex items-center space-x-2 font-bold">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Inconsistency Detected — Manual Verification Required</span>
                  </div>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    The paper mark (83.5%) is lower than the actual sum of grades (84.2%). Verification Officer confirmation is required to update candidate record for scholarship eligibility.
                  </p>
                  <button
                    onClick={() => {
                      const percField = fields.find(f => f.fieldKey === 'percentage');
                      handleOpenCorrection(percField);
                    }}
                    className="w-full py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold text-xs shadow-xs"
                  >
                    Confirm 84.2% Sum & Resolve Flag
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center space-x-2.5 text-emerald-950 font-semibold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Inconsistency Resolved — Officer confirmed true aggregate 84.2%.</span>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Cross-Document Consistency Matrix (Section 23) */}
          {activeTab === 'crossCheck' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center">
                  <FileCheck className="w-4 h-4 mr-1.5 text-brand-600" />
                  Cross-Document Consistency Matrix
                </h3>
                <p className="text-slate-500 text-[11px]">
                  Verifying name, registration number, and category alignment across all 4 student documents.
                </p>
              </div>

              <div className="space-y-3">
                {crossConsistency.comparisonMatrix.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between font-semibold text-slate-900">
                      <span>{item.attribute}</span>
                      <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {item.matchStatus}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-1 font-mono">
                      <div>Marksheet: <span className="font-semibold text-slate-900">{item.marksheet}</span></div>
                      <div>Identity: <span className="font-semibold text-slate-900">{item.identityDoc}</span></div>
                      <div>Income Cert: <span className="font-semibold text-slate-900">{item.incomeCert}</span></div>
                      <div>Category Cert: <span className="font-semibold text-slate-900">{item.categoryCert}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Simulated Verification */}
          {activeTab === 'verification' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1.5 text-brand-600" />
                  Simulated Authorised Provider Verification
                </h3>
                <p className="text-slate-500 text-[11px]">
                  Institutional central registry match and cryptographic token verification.
                </p>
              </div>

              <div className="p-4 bg-slate-900 text-slate-200 rounded-xl font-mono text-[11px] space-y-1.5">
                <div className="text-emerald-400 font-bold">Registry Match Output:</div>
                <div>Status: {verification.status}</div>
                <div>Record ID: {verification.registryRecord?.qrToken || 'NIAT-2026-X99-VERIFIED'}</div>
                <div>Issuing Authority: {verification.registryRecord?.issuingAuthority}</div>
                <div className="text-slate-400 truncate">Hash: {verification.credentialHash}</div>
              </div>

              <button
                onClick={() => setIsVerificationModalOpen(true)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center space-x-2"
              >
                <Server className="w-4 h-4" />
                <span>Re-Execute Simulated Verification Query</span>
              </button>
            </div>
          )}

          {/* Tab 5: Scholarship Impact Panel (Section 46) */}
          {activeTab === 'scholarship' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 text-xs">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center">
                  <Award className="w-4 h-4 mr-1.5 text-brand-600" />
                  Scholarship Impact & Eligibility Contribution
                </h3>
                <p className="text-slate-500 text-[11px]">
                  Shows how this document satisfies scholarship policy rules.
                </p>
              </div>

              <div className="p-4 bg-purple-50/80 border border-purple-200 rounded-xl space-y-2 text-purple-950">
                <div className="font-bold text-xs flex items-center">
                  <Sparkles className="w-4 h-4 mr-1 text-purple-700" />
                  Merit Scholarship 2026 (Award: ₹50,000 / year)
                </div>
                <p className="text-[11px] leading-relaxed text-purple-900">
                  This marksheet provides the core academic evidence. The confirmed aggregate score of <strong>84.2%</strong> surpasses the required <strong>≥ 80.0%</strong> threshold.
                </p>
                <div className="pt-2 border-t border-purple-200 flex justify-between items-center">
                  <span className="font-bold">Rule Satisfaction:</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">
                    Passed (≥ 80.0%)
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate('/recommendations/REC-2026-001')}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold flex items-center justify-center space-x-2 shadow-xs"
              >
                <span>View Full Explainable Recommendation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Full Width Traceability Evidence Chain (Section 47) */}
      <EvidenceChain
        documentTitle={doc.title}
        extractedField="Percentage = 84.2% (Confirmed)"
        validationResult="Calculation Sum Verified (421/500)"
        verificationSource="Simulated Central Registry (NIAT-2026-X99)"
        scholarshipRule="Merit Scholarship 2026 (≥ 80.0%)"
        finalOutcome="Recommended for ₹50,000 Award"
      />

      {/* Modals */}
      <FieldCorrectionModal
        isOpen={isCorrectionModalOpen}
        onClose={() => setIsCorrectionModalOpen(false)}
        documentId={doc.id}
        field={selectedCorrectionField}
        onSaved={() => {
          // Trigger local rerender
          addToast({
            title: 'Field Corrected',
            message: 'Academic calculation recalculation complete.',
            type: 'success'
          });
        }}
      />

      <SimulatedVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        documentId={doc.id}
        studentName={doc.studentName}
        registrationNo={doc.registrationNo}
      />
    </div>
  );
};
