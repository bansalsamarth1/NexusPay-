import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { TransferPage } from './pages/TransferPage';
import { CreateAccountPage } from './pages/CreateAccountPage';

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes (marketing navbar + footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected dashboard routes (sidebar layout) */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<DashboardPage />} />
        <Route path="transfer" element={<TransferPage />} />
        <Route path="create-account" element={<CreateAccountPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background-surface text-text-primary relative font-body overflow-x-hidden selection:bg-neon-primary selection:text-black">
      
      {/* Ambient Blobs */}
      <div className="fixed top-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(0,255,133,0.10)_0%,transparent_70%)] blur-[80px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[20%] left-[-100px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,209,209,0.08)_0%,transparent_70%)] blur-[60px] pointer-events-none z-0"></div>
      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-[100%] bg-[radial-gradient(ellipse,rgba(0,255,133,0.06)_0%,transparent_70%)] blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10">
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </div>
    </div>
  );
}

export default App;
