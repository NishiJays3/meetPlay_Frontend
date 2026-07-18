import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import { ProtectedRoute } from './components/ProtectedRoute'
import { GuestRoute } from './components/GuestRoute'
import { AdminLayout } from './components/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminResidentsPage from './pages/admin/AdminResidentsPage'
import AdminCreateResidentPage from './pages/admin/AdminCreateResidentPage'
import AdminFlatsPage from './pages/admin/AdminFlatsPage'
import AdminCreateFlatPage from './pages/admin/AdminCreateFlatPage'
import AdminFlatDetailPage from './pages/admin/AdminFlatDetailPage'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <GuestRoute>
            <LandingPage />
          </GuestRoute>
        }
      />
      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />

      {/* Resident */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="resident">
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Admin (guarded layout with nested pages) */}
      <Route
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/residents" element={<AdminResidentsPage />} />
        <Route path="/admin/residents/new" element={<AdminCreateResidentPage />} />
        <Route path="/admin/flats" element={<AdminFlatsPage />} />
        <Route path="/admin/flats/new" element={<AdminCreateFlatPage />} />
        <Route path="/admin/flats/:slug" element={<AdminFlatDetailPage />} />
      </Route>
    </Routes>
  )
}

export default App
