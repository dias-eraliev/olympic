import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Districts } from './pages/Organizations/Districts';
import { Clubs } from './pages/Organizations/Clubs';
import { MeasurementPoints } from './pages/Organizations/MeasurementPoints';
import { TalentID } from './pages/TalentID';
import { Competitions } from './pages/Competitions';
import { Rankings } from './pages/Rankings';
import { Analytics } from './pages/Analytics';
import { AntiDoping } from './pages/AntiDoping';
import { LoyaltyMap } from './pages/LoyaltyMap';
import { AIMotion } from './pages/AIMotion';
import { initializeMockData } from './data/mockData';

// Placeholder components for other pages
const Users = () => <div className="p-6"><h1 className="text-2xl font-semibold">Пользователи и роли</h1><p className="text-gray-600 mt-2">Скоро будет реализовано...</p></div>;
const References = () => <div className="p-6"><h1 className="text-2xl font-semibold">Справочники</h1><p className="text-gray-600 mt-2">Скоро будет реализовано...</p></div>;
const Integrations = () => <div className="p-6"><h1 className="text-2xl font-semibold">Интеграции</h1><p className="text-gray-600 mt-2">Скоро будет реализовано...</p></div>;
const AuditLog = () => <div className="p-6"><h1 className="text-2xl font-semibold">Журнал аудита</h1><p className="text-gray-600 mt-2">Скоро будет реализовано...</p></div>;

// Компонент защищенного маршрута
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

// Основные маршруты приложения
const AppRoutes: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Страница входа */}
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
      />
      
      {/* Защищенные маршруты */}
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Organizations */}
      <Route 
        path="/organizations/districts" 
        element={
          <ProtectedRoute>
            <Layout>
              <Districts />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/organizations/clubs" 
        element={
          <ProtectedRoute>
            <Layout>
              <Clubs />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/organizations/measurement-points" 
        element={
          <ProtectedRoute>
            <Layout>
              <MeasurementPoints />
            </Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Core Functions */}
      <Route 
        path="/talent-id" 
        element={
          <ProtectedRoute>
            <Layout>
              <TalentID />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/competitions" 
        element={
          <ProtectedRoute>
            <Layout>
              <Competitions />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/rankings" 
        element={
          <ProtectedRoute>
            <Layout>
              <Rankings />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <ProtectedRoute>
            <Layout>
              <Analytics />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/antidoping" 
        element={
          <ProtectedRoute>
            <Layout>
              <AntiDoping />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/loyalty-map" 
        element={
          <ProtectedRoute>
            <Layout>
              <LoyaltyMap />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ai-motion" 
        element={
          <ProtectedRoute>
            <Layout>
              <AIMotion />
            </Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Administration */}
      <Route 
        path="/administration/users" 
        element={
          <ProtectedRoute>
            <Layout>
              <Users />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/administration/references" 
        element={
          <ProtectedRoute>
            <Layout>
              <References />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/administration/integrations" 
        element={
          <ProtectedRoute>
            <Layout>
              <Integrations />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/administration/audit" 
        element={
          <ProtectedRoute>
            <Layout>
              <AuditLog />
            </Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Fallback route */}
      <Route 
        path="*" 
        element={
          isAuthenticated ? (
            <Navigate to="/" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } 
      />
    </Routes>
  );
};

function App() {
  // Инициализация моковых данных при первом запуске
  React.useEffect(() => {
    const isInitialized = localStorage.getItem('olympic_initialized');
    if (!isInitialized) {
      initializeMockData();
      localStorage.setItem('olympic_initialized', 'true');
    }
  }, []);

  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
