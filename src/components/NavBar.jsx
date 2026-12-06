import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../store/authSlice'

export default function NavBar() {
    const user = useSelector((state) => state.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    if (!user) return null

    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <nav className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 shadow-sm">
            <span className="text-lg font-bold text-gray-800">Kanban Board</span>

            <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link to="/workspace" className="text-gray-600 hover:text-blue-600">
                    Workspace
                </Link>
                <Link to="/board" className="text-gray-600 hover:text-blue-600">
                    Board
                </Link>
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">
                    Dashboard
                </Link>
                <span className="text-gray-400">|</span>
                <span className="text-gray-700">{user.name}</span>
                <button
                    onClick={handleLogout}
                    className="rounded bg-gray-100 px-3 py-1 font-medium text-gray-700 hover:bg-gray-200"
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}