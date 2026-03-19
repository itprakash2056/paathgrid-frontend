import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import {
  getAllFees, getAllStudents,
  createFee, markFeePaid
} from '../services/api'

function Fees() {
  const [fees, setFees] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')

  const [form, setForm] = useState({
    studentId: '',
    feeType: '',
    amount: '',
    dueDate: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      const [feesRes, studentsRes] = await Promise.all([
        getAllFees(),
        getAllStudents()
      ])
      setFees(feesRes.data)
      setStudents(studentsRes.data)
    } catch (err) {
      setError('Failed to load data.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit() {
    if (!form.studentId || !form.feeType || !form.amount) {
      setError('Student, fee type and amount are required.')
      return
    }
    try {
      await createFee(form)
      setShowForm(false)
      setForm({ studentId: '', feeType: '', amount: '', dueDate: '' })
      setError('')
      loadData()
    } catch (err) {
      setError('Failed to create fee record.')
    }
  }

  async function handleMarkPaid(id) {
    try {
      await markFeePaid(id)
      setMessage('✅ Fee marked as paid!')
      setTimeout(() => setMessage(''), 3000)
      loadData()
    } catch (err) {
      setError('Failed to mark fee as paid.')
    }
  }

  const filtered = fees.filter(f => {
    if (filter === 'paid') return f.isPaid
    if (filter === 'unpaid') return !f.isPaid
    return true
  })

  const totalAmount = fees.reduce((sum, f) => sum + Number(f.amount), 0)
  const paidAmount = fees.filter(f => f.isPaid).reduce((sum, f) => sum + Number(f.amount), 0)
  const unpaidAmount = totalAmount - paidAmount

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">💰 Fees</h1>
            <p className="text-gray-500 text-sm">Manage student fee records</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            + Add Fee Record
          </button>
        </div>

        {/* Error / Message */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4">
            ❌ {error}
          </div>
        )}
        {message && (
          <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg mb-4">
            {message}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">
              Rs. {totalAmount.toLocaleString()}
            </p>
            <p className="text-sm text-blue-600 font-medium">Total Amount</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">
              Rs. {paidAmount.toLocaleString()}
            </p>
            <p className="text-sm text-green-600 font-medium">Collected</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-red-600">
              Rs. {unpaidAmount.toLocaleString()}
            </p>
            <p className="text-sm text-red-600 font-medium">Pending</p>
          </div>
        </div>

        {/* Add Fee Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-700 mb-4">
              Add Fee Record
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Student Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Student *
                </label>
                <select
                  value={form.studentId}
                  onChange={e => setForm({ ...form, studentId: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Student</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} — {s.class}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fee Type */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Fee Type *
                </label>
                <select
                  value={form.feeType}
                  onChange={e => setForm({ ...form, feeType: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Fee Type</option>
                  <option value="Tuition Fee">Tuition Fee</option>
                  <option value="Exam Fee">Exam Fee</option>
                  <option value="Library Fee">Library Fee</option>
                  <option value="Sports Fee">Sports Fee</option>
                  <option value="Transport Fee">Transport Fee</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Amount (Rs.) *
                </label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })}
                  placeholder="5000"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={e => setForm({ ...form, dueDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSubmit}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
              >
                ✅ Save Fee Record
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

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {['all', 'paid', 'unpaid'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {f === 'all' ? '📋 All' : f === 'paid' ? '✅ Paid' : '❌ Unpaid'}
            </button>
          ))}
        </div>

        {/* Fees Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          {loading ? (
            <div className="text-center py-12 text-gray-500">
              ⏳ Loading fees...
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No fee records found.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Student</th>
                  <th className="px-4 py-3 text-left">Fee Type</th>
                  <th className="px-4 py-3 text-left">Amount</th>
                  <th className="px-4 py-3 text-left">Due Date</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((fee, index) => (
                  <tr
                    key={fee.id}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {fee.student?.fullName || '-'}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{fee.feeType}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">
                      Rs. {Number(fee.amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {fee.dueDate
                        ? new Date(fee.dueDate).toLocaleDateString()
                        : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        fee.isPaid
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {fee.isPaid ? '✅ Paid' : '❌ Unpaid'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {!fee.isPaid && (
                        <button
                          onClick={() => handleMarkPaid(fee.id)}
                          className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs hover:bg-green-200"
                        >
                          Mark Paid
                        </button>
                      )}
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

export default Fees
