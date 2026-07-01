import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import IDE from './pages/IDE';
import Settings from './pages/Settings';
import DatabaseSetup from './pages/DatabaseSetup';
import FirebaseIntegration from './pages/FirebaseIntegration';
import Premium from './pages/Premium';
import TermsAndConditions from './pages/TermsAndConditions';
import NotFound from './pages/NotFound';

import Navbar from './components/Navbar';
import './App.css';

// Pages that have their OWN sidebar (no top navbar needed)
const SIDEBAR_PAGES = ['/dashboard', '/ide', '/settings'];

function AppLayout() {
  const location = useLocation();
  const hasSidebar = SIDEBAR_PAGES.includes(location.pathname);

  return (
    <>
      {!hasSidebar && <Navbar />}
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ide" element={<IDE />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/database-setup" element={<DatabaseSetup />} />
        <Route path="/firebase-integration" element={<FirebaseIntegration />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;