import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Login from '@/pages/Login/Login'

// Dashboard e UserDetail só são baixados quando a pessoa entra neles.
const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'))
const UserDetail = lazy(() => import('@/pages/UserDetail/UserDetail'))

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}