import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { getAllTeachers, createTeacher, deleteTeacher } from '../services/api'

function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '',
    subject: '', qualification: '', salary: ''
  })

  useEffect(() => {
    loadTeachers()
  }, [])

  async function loadTeachers() {
    try {
      setLoading(true)
      const res = await getAllTeachers()
      setTeachers(res.data)
    } catch (err) {
      setError('Failed to load teachers. Is your API running?')
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit() {
    if (!form.fullName || !form.email) {
      setError('Full name and email are required.')
      return
    }
    try {
      await createTeacher(form)
      setShowForm(false)
      setForm({
        fullName: '', email: '', phone: '',
        subject: '', qualification: '', salary: ''
      })
      setError('')
      loadTeachers()
    } catch (err) {
      setError('Failed to add teacher.')
    }
  }

  async function handleDelete(id) {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await deleteTeacher(id)
        loadTeachers()
      } catch (err) {
        setError('Failed to delete teacher.')
      }
    }
  }

  const filtered = teachers.filter(t =>
    t.fullName.toLowerCase().includes(search.toLowerCase()) ||
    (t.subject && t.subject.toLowerCase().includes(search.toLowerCase())) ||
    (t.email && t.email.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">👨‍🏫 Teachers</h1>
            <p className="text-gray-500 text-sm">Total: {teachers.length} teachers</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            + Add Teacher
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4">
            ❌ {error}
          </div>
        )}

        {/* Add Teacher Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              Add New Teacher
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'Full Name *', key: 'fullName', type: 'text' },
                { label: 'Email *', key: 'email', type: 'email' },
                { label: 'Phone', key: 'phone', type: 'text' },
                { label: 'Subject', key: 'subject', type: 'text' },
                { label: 'Qualification', key: 'qualification', type: 'text' },
                { label: 'Salary', key: 'salary', type: 'number' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSubmit}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                ✅ Save Teacher
              </button>
              <button
                onClick={() => { setShowForm(false); setError('') }}
                className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="🔍 Search by name, subject or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          />
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          {loading ? (
            <div className="text-center py-12 text-gray-500">
              ⏳ Loading teachers...
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No teachers found. Add your first teacher!
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Full Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">Subject</th>
                  <th className="px-4 py-3 text-left">Qualification</th>
                  <th className="px-4 py-3 text-left">Salary</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((teacher, index) => (
                  <tr
                    key={teacher.id}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {teacher.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{teacher.email}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {teacher.phone || '-'}
                    </td>
                    <td className="px-4 py-3">
                      {teacher.subject ? (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          {teacher.subject}
                        </span>
                      ) : '-'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {teacher.qualification || '-'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {teacher.salary
                        ? `Rs. ${Number(teacher.salary).toLocaleString()}`
                        : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDelete(teacher.id)}
                        className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-xs hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </Layout>
  )
}

export default Teachers