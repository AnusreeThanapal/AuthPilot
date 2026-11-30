import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import { AppShell } from './components/shell/AppShell.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import { RequestAccessPage } from './pages/RequestAccessPage.tsx';
import { DashboardPage } from './pages/DashboardPage.tsx';
import { CasesPage } from './pages/CasesPage.tsx';
import { NewCasePage } from './pages/NewCasePage.tsx';
import { CaseWorkspacePage } from './pages/CaseWorkspacePage.tsx';
import { LiveRunPage } from './pages/LiveRunPage.tsx';
import { PoliciesPage } from './pages/PoliciesPage.tsx';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard.tsx';
import { SettingsPage } from './pages/SettingsPage.tsx';
import { DesignGallery } from './pages/DesignGallery.tsx';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/request-access" element={<RequestAccessPage />} />
          <Route path="/dev/design" element={<DesignGallery />} />

          {/* Protected App Routes inside Shell */}
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="cases" element={<CasesPage />} />
            <Route path="cases/new" element={<NewCasePage />} />
            <Route path="cases/:id" element={<CaseWorkspacePage />} />
            <Route path="cases/:id/run" element={<LiveRunPage />} />
            <Route path="policies" element={<PoliciesPage />} />
            <Route path="analytics" element={<AnalyticsDashboard />} />
            <Route path="audit" element={<AnalyticsDashboard />} />
            <Route path="admin/users" element={<DashboardPage />} />
            <Route path="admin/system" element={<DashboardPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
