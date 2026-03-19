import { Link, useLocation, useNavigate } from 'react-router-dom'

const menuItems = [
  { path: '/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/students', icon: '🎓', label: 'Students' },
  { path: '/teachers', icon: '👨‍🏫', label: 'Teachers' },
  { path: '/attendance', icon: '📅', label: 'Attendance' },
  { path: '/fees', icon: '💰', label: 'Fees' },
]

function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <div className="w-64 min-h-screen bg-blue-800 text-white flex flex-col fixed left-0 top-0">

      {/* Logo */}
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-xl font-bold">🏫 PaathGrid</h1>
        <p className="text-blue-300 text-xs mt-1">School Management</p>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-blue-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center font-bold text-sm">
            {user.fullName?.charAt(0) || 'A'}
          </div>
          <div>
            <p className="text-sm font-semibold">{user.fullName || 'Admin'}</p>
            <p className="text-xs text-blue-300">{user.role || 'Admin'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <p className="text-blue-400 text-xs font-semibold uppercase mb-3">
          Main Menu
        </p>
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition text-sm font-medium ${
              location.pathname === item.path
                ? 'bg-white text-blue-800'
                : 'text-blue-100 hover:bg-blue-700'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-red-600 transition text-sm font-medium"
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar