import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import StudentTracker from './pages/StudentTracker';
import StudentLogin from './pages/StudentLogin';
import StudentSignup from './pages/StudentSignup';
import ForgotPassword from './pages/ForgotPassword';
import DriverApp from './pages/DriverApp';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import RouteEditor from './pages/admin/RouteEditor';
import BusManager from './pages/admin/BusManager';
import StudentManager from './pages/admin/StudentManager';
import Notifications from './pages/admin/Notifications';
import History from './pages/admin/History';

import LandingPage from './pages/LandingPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page - Unified Entry Point */}
        <Route path="/" element={<LandingPage />} />

        {/* Student Auth & Tracker */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/signup" element={<StudentSignup />} />
        <Route path="/student/forgot-password" element={<ForgotPassword />} />
        <Route path="/student" element={<StudentTracker />} />

        {/* Driver App - Standalone Mobile View */}
        <Route path="/driver" element={<DriverApp />} />

        {/* Admin Portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="routes" element={<RouteEditor />} />
          <Route path="buses" element={<BusManager />} />
          <Route path="students" element={<StudentManager />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="history" element={<History />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
