import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './layouts/Layout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import PracticeAreas from './pages/PracticeAreas';
import Attorneys from './pages/Attorneys';
import CaseResults from './pages/CaseResults';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCases from './pages/admin/AdminCases';
import AdminInquiries from './pages/admin/AdminInquiries';
import AdminSecurity from './pages/admin/AdminSecurity';
import AdminSettings from './pages/admin/AdminSettings';
import AdminLogin from './pages/admin/AdminLogin';

// Client Pages
import ClientLogin from './pages/ClientLogin';
import ClientDashboard from './pages/ClientDashboard';

const ProtectedRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return children || <Outlet />;
};

const ClientProtectedRoute = ({ children }) => {
  const isClient = localStorage.getItem('isClient') === 'true';
  if (!isClient) return <Navigate to="/client/login" replace />;
  return children || <Outlet />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout><Outlet /></AdminLayout></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="cases" element={<AdminCases />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="security" element={<AdminSecurity />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="/client/login" element={<ClientLogin />} />
        <Route path="/client/dashboard" element={<ClientProtectedRoute><ClientDashboard /></ClientProtectedRoute>} />

        <Route path="/" element={<Layout><Outlet /></Layout>}>
          <Route index element={<Home />} />
          <Route path="practice-areas" element={<PracticeAreas />} />
          <Route path="attorneys" element={<Attorneys />} />
          <Route path="case-results" element={<CaseResults />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
