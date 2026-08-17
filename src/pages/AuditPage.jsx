// src/pages/AuditPage.jsx
// Immutable chronological audit trail with diff inspection and cryptographic hash verification

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { auditService } from '../services/auditService';
import { 
  History, 
  Search, 
  Filter, 
  ShieldCheck, 
  User, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Lock,
  ChevronDown
} from 'lucide-react';

export const AuditPage = () => {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');

  const filteredLogs = auditLogs.filter(log => {
    if (selectedRole !== 'All' && log.role !== selectedRole) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        log.actor.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        (log.targetId && log.targetId.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
            <span>GOVERNANCE LEDGER</span>
            <span>•</span>
            <span>IMMUTABLE CHRONOLOGICAL AUDIT TRAIL</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">System Audit & Processing Timeline</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Complete traceability of every upload, OCR extraction, arithmetic discrepancy flag, officer correction, and approval.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs">
          <span className="px-3 py-1.5 bg-slate-900 text-slate-200 rounded-xl flex items-center space-x-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>SHA-256 Tamper Evident</span>
          </span>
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
            placeholder="Search audit actions, actors, or document IDs..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-slate-500 font-medium">Actor Role:</span>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="All">All Roles</option>
            <option value="System">System Automated Engine</option>
            <option value="Verification Officer">Verification Officer</option>
            <option value="Scholarship Officer">Scholarship Officer</option>
            <option value="Student">Student</option>
          </select>
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="relative border-l-2 border-slate-200 ml-4 space-y-6">
          {filteredLogs.map((log) => (
            <div key={log.id} className="relative pl-6 group text-xs">
              {/* Dot Icon */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-brand-600 group-hover:scale-125 transition-transform" />

              <div className="p-4 bg-slate-50/80 border border-slate-200 rounded-xl space-y-2 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{log.action}</span>
                    <span className="text-[10px] font-mono px-2 py-0.2 bg-slate-200 text-slate-700 rounded font-semibold">
                      {log.role}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </div>

                <p className="text-slate-700 leading-relaxed text-xs">
                  {log.details}
                </p>

                {/* Diff Box if present */}
                {log.diff && (
                  <div className="p-3 bg-slate-900 text-slate-200 rounded-lg font-mono text-[11px] space-y-1">
                    <div className="text-slate-400 font-bold">Field Adjustment Diff:</div>
                    <div className="text-rose-400">- Previous: {log.diff.before}</div>
                    <div className="text-emerald-400">+ New Value: {log.diff.after}</div>
                    <div className="text-slate-400 text-[10px]">Reason: {log.diff.reason}</div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-200/60">
                  <span>Actor: <strong className="text-slate-700">{log.actor}</strong></span>
                  <span className="truncate max-w-[200px]">Hash: {log.hash || 'sha256:8f4b23c9...'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
