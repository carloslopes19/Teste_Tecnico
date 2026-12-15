import { Navigate, Route, Routes } from 'react-router'
import Login from '@/pages/Login/Login'
import UserDetail from './pages/UserDetail/UserDetail'
import Dashboard from './pages/Dashboard/Dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/users/:id" element={<UserDetail />} />
      <Route path="" element={<Navigate to="/" replace />} />
    </Routes>
  )
}