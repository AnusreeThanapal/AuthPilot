import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import { AppShell } from './components/shell/AppShell.tsx';
import { CaseLayout } from './components/case/CaseLayout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { RequestAccessPage } from './pages/RequestAccessPage.tsx';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

const DashboardPage = React.lazy(() => import('./pages/DashboardPage.tsx').then((m) => ({ default: m.DashboardPage })));
const CasesPage = React.lazy(() => import('./pages/CasesPage.tsx').then((m) => ({ default: m.CasesPage })));
const NewCasePage = React.lazy(() => import('./pages/NewCasePage.tsx').then((m) => ({ default: m.NewCasePage })));
const CaseOverviewPage = React.lazy(() => import('./pages/case/CaseOverviewPage.tsx').then((m) => ({ default: m.CaseOverviewPage })));
const CaseDocumentsPage = React.lazy(() => import('./pages/case/CaseDocumentsPage.tsx').then((m) => ({ default: m.CaseDocumentsPage })));
const LiveRunPage = React.lazy(() => import('./pages/LiveRunPage.tsx').then((m) => ({ default: m.LiveRunPage })));
const CaseAssessmentPage = React.lazy(() => import('./pages/case/CaseAssessmentPage.tsx').then((m) => ({ default: m.CaseAssessmentPage })));
const CaseReviewPage = React.lazy(() => import('./pages/case/CaseReviewPage.tsx').then((m) => ({ default: m.CaseReviewPage })));
const CaseExportPage = React.lazy(() => import('./pages/case/CaseExportPage.tsx').then((m) => ({ default: m.CaseExportPage })));
const PoliciesPage = React.lazy(() => import('./pages/PoliciesPage.tsx').then((m) => ({ default: m.PoliciesPage })));
const AnalyticsDashboard = React.lazy(() => import('./components/analytics/AnalyticsDashboard.tsx').then((m) => ({ default: m.AnalyticsDashboard })));
const AuditPage = React.lazy(() => import('./pages/AuditPage.tsx').then((m) => ({ default: m.AuditPage })));
const AdminUsersPage = React.lazy(() => import('./pages/AdminUsersPage.tsx').then((m) => ({ default: m.AdminUsersPage })));
const AdminSystemPage = React.lazy(() => import('./pages/AdminSystemPage.tsx').then((m) => ({ default: m.AdminSystemPage })));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage.tsx').then((m) => ({ default: m.SettingsPage })));
const DesignGallery = React.lazy(() => import('./pages/DesignGallery.tsx').then((m) => ({ default: m.DesignGallery })));

const PageLoader = () => (
  <div className="p-12 text-center text-xs font-semibold text-[var(--color-ink-muted)]">
    Loading page...
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/request-access" element={<RequestAccessPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/dev/design" element={<DesignGallery />} />
            <Route path="/404" element={<NotFoundPage />} />

            {/* Protected App Routes inside Spacious Shell */}
            <Route path="/app" element={<AppShell />}>
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="cases" element={<CasesPage />} />
              <Route path="cases/new" element={<NewCasePage />} />

              {/* Dedicated Separate Page per Case Operation */}
              <Route path="cases/:id" element={<CaseLayout />}>
                <Route index element={<CaseOverviewPage />} />
                <Route path="documents" element={<CaseDocumentsPage />} />
                <Route path="run" element={<LiveRunPage />} />
                <Route path="assessment" element={<CaseAssessmentPage />} />
                <Route path="review" element={<CaseReviewPage />} />
                <Route path="export" element={<CaseExportPage />} />
              </Route>

              <Route path="policies" element={<PoliciesPage />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
              <Route path="audit" element={<AuditPage />} />
              <Route path="admin/users" element={<AdminUsersPage />} />
              <Route path="admin/system" element={<AdminSystemPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
