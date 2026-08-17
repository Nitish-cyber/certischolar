// src/pages/DocumentsPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { documentService } from '../services/documentService';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfidenceBadge } from '../components/common/ConfidenceBadge';
import { 
  Files, 
  Search, 
  Filter, 
  UploadCloud, 
  ArrowUpRight, 
  AlertTriangle, 
  ShieldCheck, 
  FileText,
  ChevronRight
} from 'lucide-react';

export const DocumentsPage = () => {
  const { documents } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All'); // 'All' | 'Requires Review' | 'Verified' | 'Pending'
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const filteredDocs = documents.filter(doc => {
    // Tab filter
    if (activeTab === 'Requires Review' && !(doc.status === 'Requires Review' || doc.validationStatus === 'Warning')) return false;
    if (activeTab === 'Verified' && !doc.verificationStatus.includes('Verified')) return false;
    if (activeTab === 'Pending' && !doc.verificationStatus.includes('Pending')) return false;

    // Type filter
    if (selectedType !== 'All' && doc.documentType !== selectedType) return false;

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.studentName.toLowerCase().includes(q) ||
        doc.registrationNo.toLowerCase().includes(q) ||
        doc.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const requiresReviewCount = documents.filter(d => d.status === 'Requires Review' || d.validationStatus === 'Warning').length;
  const verifiedCount = documents.filter(d => d.verificationStatus.includes('Verified')).length;
  const pendingCount = documents.filter(d => d.verificationStatus.includes('Pending')).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>REPOSITORY</span>
            <span>•</span>
            <span>{documents.length} TOTAL DIGITAL ASSETS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Institutional Documents</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Filter, inspect OCR extractions, view confidence scores, and resolve validation flags.
          </p>
        </div>

        <button
          onClick={() => navigate('/documents/upload')}
          className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm transition-all"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload New Document</span>
        </button>
      </div>

      {/* Tabs & Filters Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 overflow-x-auto">
          {[
            { id: 'All', label: 'All Documents', count: documents.length },
            { id: 'Requires Review', label: 'Requires Review', count: requiresReviewCount, color: 'bg-amber-100 text-amber-800' },
            { id: 'Verified', label: 'Simulated Verified', count: verifiedCount, color: 'bg-emerald-100 text-emerald-800' },
            { id: 'Pending', label: 'Verification Pending', count: pendingCount, color: 'bg-blue-100 text-blue-800' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${tab.color || 'bg-slate-200 text-slate-700'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student, file name, or registration..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-slate-500 text-xs font-medium">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="All">All Document Types</option>
              <option value="Marksheet">Marksheet</option>
              <option value="Identity Document">Identity Document</option>
              <option value="Income Certificate">Income Certificate</option>
              <option value="Category Certificate">Category Certificate</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-3.5 pl-5">Document Title & ID</th>
                <th className="p-3.5">Student Candidate</th>
                <th className="p-3.5">Document Type</th>
                <th className="p-3.5">Extraction Confidence</th>
                <th className="p-3.5">Validation Check</th>
                <th className="p-3.5">Verification Provider</th>
                <th className="p-3.5 pr-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredDocs.map((doc) => {
                const isFlagged = doc.status === 'Requires Review' || doc.flag === 'inconsistency_demo';

                return (
                  <tr 
                    key={doc.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isFlagged ? 'bg-amber-50/30' : ''
                    }`}
                  >
                    <td className="p-3.5 pl-5">
                      <div className="font-semibold text-slate-900 flex items-center space-x-1.5">
                        <FileText className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                        <span>{doc.title}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {doc.id} • {doc.fileSize}
                      </div>
                    </td>

                    <td className="p-3.5">
                      <div className="font-semibold text-slate-900">{doc.studentName}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{doc.registrationNo}</div>
                    </td>

                    <td className="p-3.5 font-medium text-slate-700">
                      {doc.documentType}
                    </td>

                    <td className="p-3.5">
                      <ConfidenceBadge score={doc.overallConfidence} size="sm" />
                    </td>

                    <td className="p-3.5">
                      <StatusBadge status={doc.validationStatus} size="sm" />
                    </td>

                    <td className="p-3.5">
                      <StatusBadge status={doc.verificationStatus} size="sm" />
                    </td>

                    <td className="p-3.5 pr-5 text-right">
                      <button
                        onClick={() => navigate(`/documents/${doc.id}`)}
                        className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition-all inline-flex items-center space-x-1 ${
                          isFlagged
                            ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        <span>{isFlagged ? 'Resolve Flag' : 'Inspect'}</span>
                        <ArrowUpRight className="w-3 h-3 ml-0.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
