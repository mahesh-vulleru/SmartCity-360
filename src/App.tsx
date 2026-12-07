import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { OtpVerificationPage } from './pages/auth/OtpVerificationPage';
import { RoleSelectionPage } from './pages/auth/RoleSelectionPage';
import { AdminLayout } from './components/layout/AdminLayout';
import { OverviewDashboardPage } from './pages/admin/OverviewDashboardPage';
import { TrafficManagementPage } from './pages/admin/TrafficManagementPage';
import { WasteManagementPage } from './pages/admin/WasteManagementPage';
import { WaterManagementPage } from './pages/admin/WaterManagementPage';
import { ComplaintsPage } from './pages/admin/ComplaintsPage';
import { GisIotPage } from './pages/admin/GisIotPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/otp-verification" element={<OtpVerificationPage />} />
        <Route path="/role-selection" element={<RoleSelectionPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="overview" element={<OverviewDashboardPage />} />
          <Route path="traffic" element={<TrafficManagementPage />} />
          <Route path="waste" element={<WasteManagementPage />} />
          <Route path="water" element={<WaterManagementPage />} />
          <Route path="complaints" element={<ComplaintsPage />} />
          <Route path="gis-iot" element={<GisIotPage />} />
          <Route index element={<Navigate to="overview" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
