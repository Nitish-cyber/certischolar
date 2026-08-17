// src/components/common/AppShell.jsx
import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { GlobalSearchModal } from './GlobalSearchModal';
import { NotificationDrawer } from './NotificationDrawer';
import { PresentationWalkthroughModal } from './PresentationWalkthroughModal';
import { ToastContainer } from './ToastContainer';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Info, Sparkles } from 'lucide-react';

export const AppShell = ({ children }) => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    isNotifOpen, 
    setIsNotifOpen, 
    isPresentationOpen, 
    setIsPresentationOpen 
  } = useApp();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Prototype Scope & Regulatory Positioning Banner */}
        <div className="bg-slate-950 text-slate-300 text-[11px] px-6 py-1.5 flex items-center justify-between border-b border-slate-800 shrink-0 select-none">
          <div className="flex items-center space-x-2 truncate">
            <span className="font-semibold text-brand-400 flex items-center">
              <Sparkles className="w-3 h-3 mr-1" />
              Institutional Decision-Support Scope:
            </span>
            <span className="text-slate-300 truncate">
              OCR and consistency checks support document review but do not independently establish document authenticity.
            </span>
          </div>
          <div className="hidden lg:flex items-center space-x-3 text-[10px] font-mono text-slate-400 shrink-0">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-emerald-400 border border-slate-700">
              Provider: Simulated University Credential Registry
            </span>
            <span>NIAT Academic Portal v4.2</span>
          </div>
        </div>

        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <GlobalSearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
      <NotificationDrawer 
        isOpen={isNotifOpen} 
        onClose={() => setIsNotifOpen(false)} 
      />
      <PresentationWalkthroughModal 
        isOpen={isPresentationOpen} 
        onClose={() => setIsPresentationOpen(false)} 
      />
      <ToastContainer />
    </div>
  );
};
