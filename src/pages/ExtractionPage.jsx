// src/pages/ExtractionPage.jsx
// Extracted fields repository with inline correction and confidence categorization

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ocrService } from '../services/ocrService';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { FieldCorrectionModal } from '../components/common/FieldCorrectionModal';
import { 
  TableProperties, 
  Search, 
  Filter, 
  Edit3, 
  CheckCircle2, 
  AlertTriangle,
  History
} from 'lucide-react';

export const ExtractionPage = () => {
  const { documents, addToast } = useApp();
  const [filterConfidence, setFilterConfidence] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetDocId, setTargetDocId] = useState('DOC-2026-001');

  // Aggregate fields across top documents
  const allFields = documents.slice(0, 10).flatMap(d => {
    const docFields = ocrService.getExtractedFields(d.id);
    return docFields.map(f => ({
      ...f,
      docId: d.id,
      docTitle: d.title,
      studentName: d.studentName,
      registrationNo: d.registrationNo
    }));
  });

  const filteredFields = allFields.filter(f => {
    if (filterConfidence === 'High' && f.confidence < 90) return false;
    if (filterConfidence === 'Medium' && (f.confidence < 70 || f.confidence >= 90)) return false;
    if (filterConfidence === 'Low' && f.confidence >= 70) return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        f.fieldName.toLowerCase().includes(q) ||
        f.extractedValue.toLowerCase().includes(q) ||
        f.studentName.toLowerCase().includes(q) ||
        f.registrationNo.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenCorrection = (f) => {
    setSelectedField(f);
    setTargetDocId(f.docId);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>DATA EXTRACTION REPOSITORY</span>
            <span>•</span>
            <span>STRUCTURED KEY-VALUE PAIRS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Extracted Information</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Normalized academic fields with probabilistic confidence indicators and officer correction audit trails.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search field names, candidate tokens..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-slate-500 font-medium">Confidence:</span>
          <select
            value={filterConfidence}
            onChange={(e) => setFilterConfidence(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="All">All Confidence Bands</option>
            <option value="High">High Confidence (≥ 90%)</option>
            <option value="Medium">Medium Confidence (70-89%)</option>
            <option value="Low">Low Confidence (&lt; 70%)</option>
          </select>
        </div>
      </div>

      {/* Fields Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-3.5 pl-5">Field Name</th>
                <th className="p-3.5">Candidate / Document</th>
                <th className="p-3.5">Extracted Value</th>
                <th className="p-3.5">Normalized Value</th>
                <th className="p-3.5">Confidence</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 pr-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800 font-sans">
              {filteredFields.map((f, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 pl-5 font-bold text-slate-900">
                    {f.fieldName}
                  </td>
                  <td className="p-3.5">
                    <div className="font-semibold text-slate-900">{f.studentName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{f.docTitle}</div>
                  </td>
                  <td className="p-3.5 font-mono font-bold text-slate-900">
                    {f.extractedValue}
                  </td>
                  <td className="p-3.5 font-mono text-slate-600">
                    {f.normalizedValue || f.extractedValue}
                  </td>
                  <td className="p-3.5">
                    <ConfidenceBadge score={f.confidence} size="sm" />
                  </td>
                  <td className="p-3.5">
                    {f.isCorrected ? (
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-semibold">
                        Corrected by Officer
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                        OCR Extracted
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 pr-5 text-right">
                    <button
                      onClick={() => handleOpenCorrection(f)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold text-xs inline-flex items-center space-x-1"
                    >
                      <Edit3 className="w-3 h-3 mr-0.5" />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Field Correction Modal */}
      <FieldCorrectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        documentId={targetDocId}
        field={selectedField}
      />
    </div>
  );
};
