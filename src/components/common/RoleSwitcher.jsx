// src/components/common/RoleSwitcher.jsx
import React, { useState } from 'react';
import { useApp, ROLES } from '../../context/AppContext';
import { 
  User, 
  ShieldCheck, 
  Award, 
  Settings, 
  ChevronDown, 
  Check,
  Sparkles
} from 'lucide-react';

export const RoleSwitcher = () => {
  const { currentRole, switchRole } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const roleConfigs = [
    {
      id: ROLES.STUDENT,
      title: 'Student',
      description: 'Upload documents, view OCR extractions, check verification & scholarship recommendations',
      icon: <User className="w-4 h-4 text-blue-600" />,
      badge: 'Student Portal'
    },
    {
      id: ROLES.VERIFICATION_OFFICER,
      title: 'Verification Officer',
      description: 'Review OCR output, inspect extracted fields, correct values, resolve arithmetic inconsistencies',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
      badge: 'Examination & Verification'
    },
    {
      id: ROLES.SCHOLARSHIP_OFFICER,
      title: 'Scholarship Officer',
      description: 'Evaluate scholarship criteria, inspect explainable recommendations, approve/reject awards',
      icon: <Award className="w-4 h-4 text-purple-600" />,
      badge: 'Student Services'
    },
    {
      id: ROLES.ADMINISTRATOR,
      title: 'Administrator',
      description: 'Configure rules, set confidence thresholds, manage verification provider & view immutable audit logs',
      icon: <Settings className="w-4 h-4 text-slate-700" />,
      badge: 'System Admin'
    }
  ];

  const currentConfig = roleConfigs.find(r => r.id === currentRole) || roleConfigs[1];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2.5 px-3 py-1.5 bg-slate-100/80 hover:bg-slate-200/70 border border-slate-200/80 rounded-lg text-xs transition-all text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        title="Switch simulated user role"
      >
        <div className="p-1 rounded bg-white shadow-xs">
          {currentConfig.icon}
        </div>
        <div className="text-left hidden sm:block">
          <div className="font-semibold text-slate-900 leading-none">{currentConfig.title}</div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{currentConfig.badge}</div>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50 p-2 animate-in fade-in zoom-in-95 duration-100">
            <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900 flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-600" />
                Simulate User Role
              </span>
              <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                DEMO SWITCHER
              </span>
            </div>

            <div className="py-1 space-y-1">
              {roleConfigs.map((role) => {
                const isSelected = currentRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      switchRole(role.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg text-xs transition-colors flex items-start space-x-3 ${
                      isSelected 
                        ? 'bg-brand-50/80 border border-brand-200/70 text-brand-950' 
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className={`p-1.5 rounded-md mt-0.5 ${isSelected ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {React.cloneElement(role.icon, {
                        className: `w-4 h-4 ${isSelected ? 'text-white' : ''}`
                      })}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900">{role.title}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-brand-600 ml-2 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-tight line-clamp-2">
                        {role.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 mt-1 border-t border-slate-100 px-2 text-[10px] text-slate-400 text-center">
              Role permissions adjust available actions, badges, and dashboard widgets.
            </div>
          </div>
        </>
      )}
    </div>
  );
};
