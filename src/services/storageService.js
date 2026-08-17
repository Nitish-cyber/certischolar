// src/services/storageService.js
// Centralized storage layer with localStorage persistence and default initial mock data

import { INITIAL_STUDENTS } from '../data/students';
import { INITIAL_DOCUMENTS } from '../data/documents';
import { INITIAL_OCR_RESULTS } from '../data/ocrResults';
import { INITIAL_EXTRACTED_FIELDS } from '../data/extractedFields';
import { INITIAL_VALIDATION_RESULTS } from '../data/validationResults';
import { INITIAL_VERIFICATION_RESULTS } from '../data/verificationResults';
import { INITIAL_SCHOLARSHIPS } from '../data/scholarships';
import { INITIAL_SCHOLARSHIP_RULES } from '../data/scholarshipRules';
import { INITIAL_RECOMMENDATIONS } from '../data/recommendations';
import { INITIAL_AUDIT_LOGS } from '../data/auditLogs';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { INITIAL_REPORTS } from '../data/reports';

const KEYS = {
  STUDENTS: 'certischolar_students_v1',
  DOCUMENTS: 'certischolar_documents_v1',
  OCR_RESULTS: 'certischolar_ocr_results_v1',
  EXTRACTED_FIELDS: 'certischolar_extracted_fields_v1',
  VALIDATION_RESULTS: 'certischolar_validation_results_v1',
  VERIFICATION_RESULTS: 'certischolar_verification_results_v1',
  SCHOLARSHIPS: 'certischolar_scholarships_v1',
  SCHOLARSHIP_RULES: 'certischolar_scholarship_rules_v1',
  RECOMMENDATIONS: 'certischolar_recommendations_v1',
  AUDIT_LOGS: 'certischolar_audit_logs_v1',
  NOTIFICATIONS: 'certischolar_notifications_v1',
  REPORTS: 'certischolar_reports_v1',
  CURRENT_ROLE: 'certischolar_current_role_v1',
  ACTIVE_STUDENT_ID: 'certischolar_active_student_id_v1',
  SYSTEM_CONFIG: 'certischolar_system_config_v1'
};

const DEFAULT_CONFIG = {
  highConfidenceThreshold: 90,
  mediumConfidenceThreshold: 70,
  autoVerifyAboveThreshold: false,
  verificationProvider: 'Simulated University Credential Registry v2.4',
  providerStatus: 'Connected (Simulated)',
  institutionName: 'National Institute of Advanced Technology',
  currentAcademicCycle: '2025-2026'
};

function getItem(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.warn(`Error reading ${key} from localStorage:`, e);
    return defaultValue;
  }
}

function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Error saving ${key} to localStorage:`, e);
  }
}

export const storageService = {
  // Initialization
  init() {
    if (!localStorage.getItem(KEYS.STUDENTS)) {
      setItem(KEYS.STUDENTS, INITIAL_STUDENTS);
    }
    if (!localStorage.getItem(KEYS.DOCUMENTS)) {
      setItem(KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
    }
    if (!localStorage.getItem(KEYS.OCR_RESULTS)) {
      setItem(KEYS.OCR_RESULTS, INITIAL_OCR_RESULTS);
    }
    if (!localStorage.getItem(KEYS.EXTRACTED_FIELDS)) {
      setItem(KEYS.EXTRACTED_FIELDS, INITIAL_EXTRACTED_FIELDS);
    }
    if (!localStorage.getItem(KEYS.VALIDATION_RESULTS)) {
      setItem(KEYS.VALIDATION_RESULTS, INITIAL_VALIDATION_RESULTS);
    }
    if (!localStorage.getItem(KEYS.VERIFICATION_RESULTS)) {
      setItem(KEYS.VERIFICATION_RESULTS, INITIAL_VERIFICATION_RESULTS);
    }
    if (!localStorage.getItem(KEYS.SCHOLARSHIPS)) {
      setItem(KEYS.SCHOLARSHIPS, INITIAL_SCHOLARSHIPS);
    }
    if (!localStorage.getItem(KEYS.SCHOLARSHIP_RULES)) {
      setItem(KEYS.SCHOLARSHIP_RULES, INITIAL_SCHOLARSHIP_RULES);
    }
    if (!localStorage.getItem(KEYS.RECOMMENDATIONS)) {
      setItem(KEYS.RECOMMENDATIONS, INITIAL_RECOMMENDATIONS);
    }
    if (!localStorage.getItem(KEYS.AUDIT_LOGS)) {
      setItem(KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    }
    if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
      setItem(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    }
    if (!localStorage.getItem(KEYS.REPORTS)) {
      setItem(KEYS.REPORTS, INITIAL_REPORTS);
    }
    if (!localStorage.getItem(KEYS.SYSTEM_CONFIG)) {
      setItem(KEYS.SYSTEM_CONFIG, DEFAULT_CONFIG);
    }
    if (!localStorage.getItem(KEYS.CURRENT_ROLE)) {
      setItem(KEYS.CURRENT_ROLE, 'Verification Officer'); // Default role for richest experience
    }
    if (!localStorage.getItem(KEYS.ACTIVE_STUDENT_ID)) {
      setItem(KEYS.ACTIVE_STUDENT_ID, 'STU-2024-001'); // Priya Sharma
    }
  },

  // Reset to original demo dataset
  resetAll() {
    setItem(KEYS.STUDENTS, INITIAL_STUDENTS);
    setItem(KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
    setItem(KEYS.OCR_RESULTS, INITIAL_OCR_RESULTS);
    setItem(KEYS.EXTRACTED_FIELDS, INITIAL_EXTRACTED_FIELDS);
    setItem(KEYS.VALIDATION_RESULTS, INITIAL_VALIDATION_RESULTS);
    setItem(KEYS.VERIFICATION_RESULTS, INITIAL_VERIFICATION_RESULTS);
    setItem(KEYS.SCHOLARSHIPS, INITIAL_SCHOLARSHIPS);
    setItem(KEYS.SCHOLARSHIP_RULES, INITIAL_SCHOLARSHIP_RULES);
    setItem(KEYS.RECOMMENDATIONS, INITIAL_RECOMMENDATIONS);
    setItem(KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    setItem(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    setItem(KEYS.REPORTS, INITIAL_REPORTS);
    setItem(KEYS.SYSTEM_CONFIG, DEFAULT_CONFIG);
    setItem(KEYS.CURRENT_ROLE, 'Verification Officer');
    setItem(KEYS.ACTIVE_STUDENT_ID, 'STU-2024-001');
    window.location.reload();
  },

  // Generic Getters/Setters
  get(entityKey) {
    return getItem(KEYS[entityKey], null);
  },

  set(entityKey, data) {
    setItem(KEYS[entityKey], data);
  },

  // Role & Session
  getCurrentRole() {
    return getItem(KEYS.CURRENT_ROLE, 'Verification Officer');
  },

  setCurrentRole(role) {
    setItem(KEYS.CURRENT_ROLE, role);
  },

  getActiveStudentId() {
    return getItem(KEYS.ACTIVE_STUDENT_ID, 'STU-2024-001');
  },

  setActiveStudentId(studentId) {
    setItem(KEYS.ACTIVE_STUDENT_ID, studentId);
  },

  getConfig() {
    return getItem(KEYS.SYSTEM_CONFIG, DEFAULT_CONFIG);
  },

  setConfig(config) {
    setItem(KEYS.SYSTEM_CONFIG, config);
  }
};
