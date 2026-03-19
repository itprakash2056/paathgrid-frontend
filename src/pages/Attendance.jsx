import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getAllStudents, markAttendance, getAttendanceByDate } from '../services/api'

function Attendance() {
  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadStudents()
  }, [])

  useEffect(() => {
    if (students.length > 0) loadAttendance()
  }, [date, students])

  async function loadStudents() {
    try {
      const res = await getAllStudents()
      setStudents(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function loadAttendance() {
    try {
      const res = await getAttendanceByDate(date)
      const map = {}
      res.data.forEach(a => {
        map[a.studentId] = a.status
      })
      setAttendance(map)
    } catch (err) {
      console.error(err)
    }
  }

  function handleStatus(studentId, status) {
    setAttendance(prev => ({ ...prev, [studentId]: status }))
  }

  function markAll(status) {
    const map = {}
    students.forEach(s => { map[s.id] = status })
    setAttendance(map)
  }

  async function handleSave() {
    try {
      setSaving(true)
      for (const student of students) {
        const status = attendance[student.id] || 'absent'
        await markAttendance({
          studentId: student.id,
          date: date,
          status: status
        })
      }
      setMessage('✅ Attendance saved successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('❌ Failed to save attendance.')
    } finally {
      setSaving(false)
    }
  }

  const presentCount = Object.values(attendance).filter(s => s === 'present').length
  const absentCount = Object.values(attendance).filter(s => s === 'absent').length
  const lateCount = Object.values(attendance).filter(s => s === 'late').length

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">📅 Attendance</h1>
            <p className="text-gray-500 text-sm">Mark daily student attendance</p>
          </div>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        {/* Message */}
        {message && (
          <div className={`px-4 py-3 rounded-lg mb-4 ${
            message.includes('✅')
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{presentCount}</p>
            <p className="text-sm text-green-600 font-medium">Present</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-red-600">{absentCount}</p>
            <p className="text-sm text-red-600 font-medium">Absent</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-yellow-600">{lateCount}</p>
            <p className="text-sm text-yellow-600 font-medium">Late</p>
          </div>
        </div>

        {/* Mark All Buttons */}
        <div className="flex gap-3 mb-4">
          <span className="text-sm text-gray-500 self-center">Mark all:</span>
          <button
            onClick={() => markAll('present')}
            className="bg-green-100 text-green-700 px-4 py-1 rounded-lg text-sm hover:bg-green-200"
          >
            ✅ All Present
          </button>
          <button
            onClick={() => markAll('absent')}
            className="bg-red-100 text-red-700 px-4 py-1 rounded-lg text-sm hover:bg-red-200"
          >
            ❌ All Absent
          </button>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
          {loading ? (
            <div className="text-center py-12 text-gray-500">
              ⏳ Loading students...
            </div>
          ) : students.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No students found. Add students first!
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Student Name</th>
                  <th className="px-4 py-3 text-left">Class</th>
                  <th className="px-4 py-3 text-left">Roll No</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr
                    key={student.id}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {student.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{student.class}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {student.rollNumber || '-'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {['present', 'absent', 'late'].map(status => (
                          <button
                            key={status}
                            onClick={() => handleStatus(student.id, status)}
                            className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition ${
                              attendance[student.id] === status
                                ? status === 'present'
                                  ? 'bg-green-500 text-white'
                                  : status === 'absent'
                                  ? 'bg-red-500 text-white'
                                  : 'bg-yellow-500 text-white'
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={saving || students.length === 0}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 w-full"
        >
          {saving ? '⏳ Saving...' : '💾 Save Attendance'}
        </button>

      </div>
    </Layout>
  )
}

export default Attendance