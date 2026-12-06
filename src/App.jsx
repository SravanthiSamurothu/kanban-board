import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Board from './components/Board'
import Login from './pages/Login'
import Register from './pages/Register'
import Workspace from './pages/Workspace'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/workspace" element={<Workspace />} />
        <Route path="/board" element={<Board />} />
      </Routes>
    </div>
  )
}