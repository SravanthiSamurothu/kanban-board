import { Routes, Route } from 'react-router-dom'
import Board from './components/Board'
import Login from './pages/Login'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/board" element={<Board />} />
    </Routes>
  )
}