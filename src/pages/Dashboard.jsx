import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { getAllStudents, getAllTeachers, getUnpaidFees } from '../services/api'

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    unpaidFees: 0,
  })
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    async function loadStats() {
      try {
        const [studentsRes, teachersRes, feesRes] = await Promise.all([
          getAllStudents(),
          getAllTeachers(),
          getUnpaidFees(),
        ])
        setStats({
          students: studentsRes.data.length,
          teachers: teachersRes.data.length,
          unpaidFees: feesRes.data.length,
        })
      } catch (err) {
        console.error('Failed to load stats', err)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  const cards = [
    {
      label: 'Total Students',
      value: stats.students,
      icon: '🎓',
      color: 'bg-blue-500',
    },
    {
      label: 'Total Teachers',
      value: stats.teachers,
      icon: '👨‍🏫',
      color: 'bg-green-500',
    },
    {
      label: 'Unpaid Fees',
      value: stats.unpaidFees,
      icon: '💰',
      color: 'bg-red-500',
    },
    {
      label: 'Academic Year',
      value: '2025/26',
      icon: '📅',
      color: 'bg-purple-500',
    },
  ]

  const quickActions = [
    { label: 'Add Student', icon: '➕🎓', path: '/students' },
    { label: 'Mark Attendance', icon: '✅📅', path: '/attendance' },
    { label: 'Collect Fee', icon: '💵', path: '/fees' },
    { label: 'Add Teacher', icon: '➕👨‍🏫', path: '/teachers' },
  ]

  return (
    <Layout>
      <div className="p-6">

        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            👋 Welcome back, {user.fullName || 'Admin'}!
          </h1>
          <p className="text-gray-500 mt-1">
            Here is what is happening at your school today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cards.map((card, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{card.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">
                    {loading ? '...' : card.value}
                  </p>
                </div>
                <div className={`${card.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-700 mb-4">
            ⚡ Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => navigate(action.path)}
                className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition cursor-pointer border border-gray-200 w-full"
              >
                <span className="text-2xl mb-2">{action.icon}</span>
                <span className="text-sm font-medium text-gray-700">
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  )
}

export default Dashboard