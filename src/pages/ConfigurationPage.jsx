// src/pages/ConfigurationPage.jsx
// System configuration for OCR thresholds, validation rules, scholarship policies, and verification provider

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { storageService } from '../services/storageService';
import { 
  Settings, 
  Sliders, 
  ShieldCheck, 
  Award, 
  Server, 
  CheckCircle2,
  Save,
  RotateCcw
} from 'lucide-react';

export const ConfigurationPage = () => {
  const { addToast } = useApp();
  const config = storageService.getConfig();

  const [highThreshold, setHighThreshold] = useState(config.highConfidenceThreshold || 90);
  const [mediumThreshold, setMediumThreshold] = useState(config.mediumConfidenceThreshold || 70);
  const [verificationProvider, setVerificationProvider] = useState(config.verificationProvider);
  const [autoVerifyAboveThreshold, setAutoVerifyAboveThreshold] = useState(config.autoVerifyAboveThreshold);

  const handleSave = (e) => {
    e.preventDefault();
    storageService.setConfig({
      ...config,
      highConfidenceThreshold: highThreshold,
      mediumConfidenceThreshold: mediumThreshold,
      verificationProvider,
      autoVerifyAboveThreshold
    });

    addToast({
      title: 'Configuration Saved',
      message: 'Updated OCR confidence bands and simulated provider settings.',
      type: 'success'
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto text-xs">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-slate-500 font-mono">
            <span>ADMINISTRATION</span>
            <span>•</span>
            <span>POLICY & THRESHOLD ENGINE</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">System Configuration</h1>
          <p className="text-slate-500 mt-0.5">
            Configure OCR confidence boundaries, arithmetic validation rules, and provider integrations.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* OCR Confidence Thresholds (Section 49) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
            <div className="p-1.5 bg-brand-50 text-brand-600 rounded-lg">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">OCR Confidence Thresholds</h3>
              <p className="text-slate-500 text-[11px]">Control automatic acceptance vs mandatory manual review flags</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">High Confidence Band (Auto-Accepted if Validated):</span>
                <span className="font-mono text-emerald-700 font-bold">{highThreshold}%</span>
              </div>
              <input
                type="range"
                min="80"
                max="99"
                value={highThreshold}
                onChange={(e) => setHighThreshold(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <p className="text-[11px] text-slate-400 mt-0.5">
                Tokens at or above {highThreshold}% are classified as High Confidence.
              </p>
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Medium / Review Threshold:</span>
                <span className="font-mono text-amber-700 font-bold">{mediumThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="85"
                value={mediumThreshold}
                onChange={(e) => setMediumThreshold(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <p className="text-[11px] text-slate-400 mt-0.5">
                Tokens below {mediumThreshold}% are flagged as Low Confidence and automatically routed to officer review.
              </p>
            </div>
          </div>
        </div>

        {/* Verification Provider Configuration */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-3">
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
              <Server className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Authorised Verification Provider Target</h3>
              <p className="text-slate-500 text-[11px]">Select active gateway provider for credential verification</p>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-800 mb-1">
              Active Provider Adapter
            </label>
            <select
              value={verificationProvider}
              onChange={(e) => setVerificationProvider(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:outline-none"
            >
              <option value="Simulated University Credential Registry v2.4">
                Simulated University Credential Registry v2.4 (Default)
              </option>
              <option value="National Academic Depository (Simulated Mock)">
                National Academic Depository (Simulated Mock)
              </option>
              <option value="State Examination Board Direct Gateway">
                State Examination Board Direct Gateway (Planned Integration)
              </option>
            </select>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 text-[11px]">
            <strong>Production Readiness: </strong> The frontend service layer exposes standard Promise-based methods (e.g. <code>verifyDocument()</code>) ready to swap mock payloads for production REST/OAuth APIs without refactoring.
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-end space-x-3">
          <button
            type="submit"
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold flex items-center space-x-2 shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
