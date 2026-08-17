// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/common/AppShell';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { UploadPage } from './pages/UploadPage';
import { DocumentDetailPage } from './pages/DocumentDetailPage';
import { OCRPage } from './pages/OCRPage';
import { ExtractionPage } from './pages/ExtractionPage';
import { ValidationPage } from './pages/ValidationPage';
import { VerificationPage } from './pages/VerificationPage';
import { ReviewPage } from './pages/ReviewPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { ScholarshipDetailPage } from './pages/ScholarshipDetailPage';
import { EligibilityPage } from './pages/EligibilityPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { RecommendationDetailPage } from './pages/RecommendationDetailPage';
import { ReportsPage } from './pages/ReportsPage';
import { AuditPage } from './pages/AuditPage';
import { ConfigurationPage } from './pages/ConfigurationPage';
import { SecurityPage } from './pages/SecurityPage';
import { PresentationPage } from './pages/PresentationPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing & Login */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Authenticated Application Shell Routes */}
          <Route
            path="/dashboard"
            element={
              <AppShell>
                <DashboardPage />
              </AppShell>
            }
          />
          <Route
            path="/documents"
            element={
              <AppShell>
                <DocumentsPage />
              </AppShell>
            }
          />
          <Route
            path="/documents/upload"
            element={
              <AppShell>
                <UploadPage />
              </AppShell>
            }
          />
          <Route
            path="/documents/:id"
            element={
              <AppShell>
                <DocumentDetailPage />
              </AppShell>
            }
          />
          <Route
            path="/ocr"
            element={
              <AppShell>
                <OCRPage />
              </AppShell>
            }
          />
          <Route
            path="/ocr/:id"
            element={
              <AppShell>
                <OCRPage />
              </AppShell>
            }
          />
          <Route
            path="/extraction"
            element={
              <AppShell>
                <ExtractionPage />
              </AppShell>
            }
          />
          <Route
            path="/validation"
            element={
              <AppShell>
                <ValidationPage />
              </AppShell>
            }
          />
          <Route
            path="/validation/:id"
            element={
              <AppShell>
                <ValidationPage />
              </AppShell>
            }
          />
          <Route
            path="/verification"
            element={
              <AppShell>
                <VerificationPage />
              </AppShell>
            }
          />
          <Route
            path="/verification/:id"
            element={
              <AppShell>
                <VerificationPage />
              </AppShell>
            }
          />
          <Route
            path="/review"
            element={
              <AppShell>
                <ReviewPage />
              </AppShell>
            }
          />
          <Route
            path="/scholarships"
            element={
              <AppShell>
                <ScholarshipsPage />
              </AppShell>
            }
          />
          <Route
            path="/scholarships/:id"
            element={
              <AppShell>
                <ScholarshipDetailPage />
              </AppShell>
            }
          />
          <Route
            path="/eligibility"
            element={
              <AppShell>
                <EligibilityPage />
              </AppShell>
            }
          />
          <Route
            path="/recommendations"
            element={
              <AppShell>
                <RecommendationsPage />
              </AppShell>
            }
          />
          <Route
            path="/recommendations/:id"
            element={
              <AppShell>
                <RecommendationDetailPage />
              </AppShell>
            }
          />
          <Route
            path="/reports"
            element={
              <AppShell>
                <ReportsPage />
              </AppShell>
            }
          />
          <Route
            path="/audit"
            element={
              <AppShell>
                <AuditPage />
              </AppShell>
            }
          />
          <Route
            path="/configuration"
            element={
              <AppShell>
                <ConfigurationPage />
              </AppShell>
            }
          />
          <Route
            path="/security"
            element={
              <AppShell>
                <SecurityPage />
              </AppShell>
            }
          />
          <Route
            path="/presentation"
            element={
              <AppShell>
                <PresentationPage />
              </AppShell>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
