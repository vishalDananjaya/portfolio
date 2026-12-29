import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CMSProvider } from './context/CMSContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AchievementPage } from './pages/AchievementPage';
import { EducationPage } from './pages/EducationPage';
import { HubPage } from './pages/HubPage';
import { SocialPage } from './pages/SocialPage';
import { ConnectPage } from './pages/ConnectPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export function App() {
  return (
    <ToastProvider>
      <CMSProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <PublicLayout>
                  <HomePage />
                </PublicLayout>
              }
            />
            <Route
              path="/projects"
              element={
                <PublicLayout>
                  <ProjectsPage />
                </PublicLayout>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <PublicLayout>
                  <ProjectDetailPage />
                </PublicLayout>
              }
            />
            <Route
              path="/achievement"
              element={
                <PublicLayout>
                  <AchievementPage />
                </PublicLayout>
              }
            />
            <Route
              path="/education"
              element={
                <PublicLayout>
                  <EducationPage />
                </PublicLayout>
              }
            />
            <Route
              path="/hub"
              element={
                <PublicLayout>
                  <HubPage />
                </PublicLayout>
              }
            />
            <Route
              path="/social"
              element={
                <PublicLayout>
                  <SocialPage />
                </PublicLayout>
              }
            />
            <Route
              path="/connect"
              element={
                <PublicLayout>
                  <ConnectPage />
                </PublicLayout>
              }
            />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CMSProvider>
    </ToastProvider>
  );
}

export default App;
