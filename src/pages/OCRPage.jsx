// src/pages/OCRPage.jsx
// OCR Text extraction workspace with bounding boxes, confidence score distribution, and low-confidence handling

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ocrService } from '../services/ocrService';
import { documentService } from '../services/documentService';
import { InteractiveDocumentViewer } from '../components/common/InteractiveDocumentViewer';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Scan, 
  Layers, 
  ShieldCheck, 
  AlertTriangle, 
  Cpu, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  FileText
} from 'lucide-react';

export const OCRPage = () => {
  const { id = 'DOC-2026-001' } = useParams();
  const { documents } = useApp();
  const navigate = useNavigate();

  const [selectedDocId, setSelectedDocId] = useState(id);
  const [activeFieldKey, setActiveFieldKey] = useState(null);

  const doc = documentService.getDocumentById(selectedDocId) || documents[0];
  const ocrData = ocrService.getOCRResult(doc.id);
  const fields = ocrService.getExtractedFields(doc.id);

  // Demo scenario 3: Ananya Sharma low confidence (Section 55)
  const isLowConfidenceScenario = doc.id === 'DOC-2026-006' || doc.overallConfidence < 70;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>OCR ENGINE v4.2</span>
            <span>•</span>
            <span>SIMULATED TEXT EXTRACTION & SPATIAL BOUNDING BOXES</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Optical Text Extraction</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Inspecting {ocrData.totalTextRegions} text regions, confidence thresholds, and spatial coordinates.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={selectedDocId}
            onChange={(e) => setSelectedDocId(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
          >
            {documents.slice(0, 8).map(d => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.studentName}) — {d.overallConfidence}%
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Low Confidence Scenario Alert Banner (Section 55) */}
      {isLowConfidenceScenario && (
        <div className="bg-rose-50 border border-rose-300 p-4 rounded-2xl flex items-start space-x-3 text-rose-950 text-xs">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-sm">Responsible AI Alert: Low Optical Extraction Confidence Detected</span>
            <p className="text-[11px] text-rose-900 mt-0.5 leading-relaxed">
              Student candidate name was detected with only <strong>58% confidence</strong> due to faint optical toner contrast. The platform blocks automatic acceptance and mandates manual officer review.
            </p>
          </div>
        </div>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Document Viewer */}
        <div className="lg:col-span-6 xl:col-span-7">
          <InteractiveDocumentViewer
            documentId={doc.id}
            documentTitle={doc.title}
            activeFieldKey={activeFieldKey}
            onSelectField={setActiveFieldKey}
            calculatedPercentage={84.2}
            printedPercentage={83.5}
          />
        </div>

        {/* Right Column: OCR Processing Analytics */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-4 text-xs">
          {/* Engine Processing Summary Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-brand-50 text-brand-600 rounded-lg">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">OCR Telemetry Summary</h3>
              </div>
              <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-mono font-bold text-[10px]">
                {ocrData.processingDurationMs}ms LATENCY
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-500 text-[10px] block">Text Regions Processed</span>
                <span className="font-bold text-slate-900 text-base">{ocrData.totalTextRegions}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-500 text-[10px] block">Mean Optical Confidence</span>
                <span className="font-bold text-emerald-700 text-base">{ocrData.meanConfidence}%</span>
              </div>
            </div>

            {/* Stages Checklist */}
            <div className="space-y-1.5 pt-2">
              {[
                'Reading & Preprocessing Image Layout',
                'Detecting Text Regions & Tokens (247 blocks)',
                'Identifying Key-Value Candidate Pairs',
                'Extracting Normalized Fields',
                'Assigning Probabilistic Confidence Distribution'
              ].map((stage, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{stage}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Extracted Fields with Bounding Box Sync */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Field Extraction Confidence Analysis</h3>
            <div className="space-y-2">
              {fields.map((f) => (
                <div
                  key={f.id}
                  onMouseEnter={() => setActiveFieldKey(f.fieldKey)}
                  onMouseLeave={() => setActiveFieldKey(null)}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                    activeFieldKey === f.fieldKey
                      ? 'bg-brand-50 border-brand-300 ring-1 ring-brand-400'
                      : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="text-slate-500 text-[11px] block">{f.fieldName}</span>
                    <span className="font-bold text-slate-900 font-mono text-sm">{f.extractedValue}</span>
                  </div>
                  <ConfidenceBadge score={f.confidence} size="md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
