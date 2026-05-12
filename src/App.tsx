import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import LandingPage from '@/pages/LandingPage'
import LoginPage from '@/pages/LoginPage'
import SignupPage from '@/pages/SignupPage'
import TwoFactorSetup from '@/pages/TwoFactorSetup'
import TwoFactorVerify from '@/pages/TwoFactorVerify'
import AppDashboard from '@/pages/app/AppDashboard'
import AdminPanel from '@/pages/admin/AdminPanel'

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { user, profile, loading, totpRequired } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (totpRequired) return <Navigate to="/verify-2fa" replace />
  if (adminOnly && profile?.role !== 'admin') return <Navigate to="/app" replace />
  if (!adminOnly && profile?.role === 'admin') return <Navigate to="/admin" replace />

  return <>{children}</>
}

function AppRoutes() {
  const { user, profile, loading, totpRequired } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={user && !totpRequired ? <Navigate to={profile?.role === 'admin' ? '/admin' : '/app'} replace /> : <LoginPage />}
      />
      <Route
        path="/signup"
        element={user ? <Navigate to="/app" replace /> : <SignupPage />}
      />
      <Route path="/setup-2fa" element={<TwoFactorSetup />} />
      <Route path="/verify-2fa" element={<TwoFactorVerify />} />
      <Route
        path="/app/*"
        element={
          <ProtectedRoute>
            <AppDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute adminOnly>
            <AdminPanel />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '12px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
    </AuthProvider>
  )
}
