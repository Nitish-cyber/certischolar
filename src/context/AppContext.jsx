// src/context/AppContext.jsx
// React context providing global role management, reactive data states, and presentation orchestrator

import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import { auditService } from '../services/auditService';

const AppContext = createContext();

export const ROLES = {
  STUDENT: 'Student',
  VERIFICATION_OFFICER: 'Verification Officer',
  SCHOLARSHIP_OFFICER: 'Scholarship Officer',
  ADMINISTRATOR: 'Administrator'
};

export const AppProvider = ({ children }) => {
  // Initialize storage
  useEffect(() => {
    storageService.init();
  }, []);

  const [currentRole, setCurrentRoleState] = useState(() => storageService.getCurrentRole());
  const [activeStudentId, setActiveStudentIdState] = useState(() => storageService.getActiveStudentId());
  const [students, setStudents] = useState(() => storageService.get('STUDENTS') || []);
  const [documents, setDocuments] = useState(() => storageService.get('DOCUMENTS') || []);
  const [auditLogs, setAuditLogs] = useState(() => storageService.get('AUDIT_LOGS') || []);
  const [notifications, setNotifications] = useState(() => storageService.get('NOTIFICATIONS') || []);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [presentationStep, setPresentationStep] = useState(0);
  const [toasts, setToasts] = useState([]);

  // Sync state whenever custom events fire from services
  const refreshAll = () => {
    setStudents(storageService.get('STUDENTS') || []);
    setDocuments(storageService.get('DOCUMENTS') || []);
    setAuditLogs(storageService.get('AUDIT_LOGS') || []);
    setNotifications(storageService.get('NOTIFICATIONS') || []);
  };

  useEffect(() => {
    const handleSync = () => refreshAll();
    window.addEventListener('certischolar:document_updated', handleSync);
    window.addEventListener('certischolar:document_uploaded', handleSync);
    window.addEventListener('certischolar:field_corrected', handleSync);
    window.addEventListener('certischolar:validation_resolved', handleSync);
    window.addEventListener('certischolar:verification_completed', handleSync);
    window.addEventListener('certischolar:manual_review_submitted', handleSync);
    window.addEventListener('certischolar:recommendation_updated', handleSync);
    window.addEventListener('certischolar:audit_updated', handleSync);

    return () => {
      window.removeEventListener('certischolar:document_updated', handleSync);
      window.removeEventListener('certischolar:document_uploaded', handleSync);
      window.removeEventListener('certischolar:field_corrected', handleSync);
      window.removeEventListener('certischolar:validation_resolved', handleSync);
      window.removeEventListener('certischolar:verification_completed', handleSync);
      window.removeEventListener('certischolar:manual_review_submitted', handleSync);
      window.removeEventListener('certischolar:recommendation_updated', handleSync);
      window.removeEventListener('certischolar:audit_updated', handleSync);
    };
  }, []);

  const switchRole = (newRole) => {
    storageService.setCurrentRole(newRole);
    setCurrentRoleState(newRole);
    addToast({
      title: `Switched Role to ${newRole}`,
      message: `Now accessing institutional workspace with ${newRole} privileges.`,
      type: 'info'
    });
  };

  const switchStudent = (studentId) => {
    storageService.setActiveStudentId(studentId);
    setActiveStudentIdState(studentId);
    const stu = students.find(s => s.id === studentId);
    addToast({
      title: `Active Student: ${stu ? stu.name : studentId}`,
      message: `Switched perspective to ${stu?.programme || 'Selected Student'}.`,
      type: 'info'
    });
  };

  const addToast = ({ title, message, type = 'info', duration = 4000 }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  };

  const markNotificationRead = (notifId) => {
    const updated = notifications.map(n => n.id === notifId ? { ...n, isRead: true } : n);
    setNotifications(updated);
    storageService.set('NOTIFICATIONS', updated);
  };

  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <AppContext.Provider
      value={{
        currentRole,
        switchRole,
        activeStudentId,
        activeStudent,
        switchStudent,
        students,
        documents,
        auditLogs,
        notifications,
        unreadCount,
        markNotificationRead,
        isSearchOpen,
        setIsSearchOpen,
        isNotifOpen,
        setIsNotifOpen,
        isPresentationOpen,
        setIsPresentationOpen,
        presentationStep,
        setPresentationStep,
        toasts,
        addToast,
        refreshAll,
        resetToDemo: storageService.resetAll
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
