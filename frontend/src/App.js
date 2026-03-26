// App.js - Root component with React Router setup
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// Layout
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth pages
import LoginPage    from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// App pages
import DashboardPage     from './pages/admin/DashboardPage';
import StudentsPage      from './pages/student/StudentsPage';
import AddStudentPage    from './pages/student/AddStudentPage';
import StudentDetailPage from './pages/student/StudentDetailPage';
import ClassesPage       from './pages/admin/ClassesPage';
import ProfilePage       from './pages/admin/ProfilePage';
import NotFoundPage      from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        {/* Global toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 16px',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />

        <Routes>
          {/* ── Public routes ──────────────────────────────── */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* ── Protected routes (any logged-in user) ────── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard"          element={<DashboardPage />} />
              <Route path="/students"           element={<StudentsPage />} />
              <Route path="/students/:id"       element={<StudentDetailPage />} />
              <Route path="/classes"            element={<ClassesPage />} />
              <Route path="/profile"            element={<ProfilePage />} />

              {/* Admin-only routes */}
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/students/new" element={<AddStudentPage />} />
              </Route>
            </Route>
          </Route>

          {/* ── Redirects ──────────────────────────────────── */}
          <Route path="/"  element={<Navigate to="/dashboard" replace />} />
          <Route path="*"  element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
