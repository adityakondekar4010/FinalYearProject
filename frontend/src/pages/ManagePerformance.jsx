import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function ManagePerformance() {
    const [drivers, setDrivers] = useState([])
    const [records, setRecords] = useState([])
    const [form, setForm] = useState({ driver_id: '', month: '', attendance: '', feedback: '' })

    async function loadData() {
        const drvRes = await api.get('/driver')
        const perfRes = await api.get('/hr/performance')
        if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
        if (perfRes.data.status === 'Succes') setRecords(perfRes.data.data)
    }

    useEffect(() => { loadData() }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.post('/hr/performance', form)
        if (res.data.status === 'Succes') {
            alert('Performance saved!')
            loadData()
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Manage Performance</h1>
                <Link to="/admin" className="btn btn-sm">Back to Admin</Link>
            </div>

            <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md p-6 space-y-4">
                <select className="select select-bordered w-full" onChange={(e) => setForm({ ...form, driver_id: e.target.value })} required>
                    <option value="">Select Driver</option>
                    {drivers.map((d) => <option key={d.id} value={d.id}>{d.drv_name}</option>)}
                </select>
                <input placeholder="Month (e.g. January)" className="input input-md w-full" onChange={(e) => setForm({ ...form, month: e.target.value })} required />
                <input type="number" placeholder="Attendance (days)" className="input input-md w-full" onChange={(e) => setForm({ ...form, attendance: e.target.value })} required />
                <textarea placeholder="Feedback" className="textarea textarea-bordered w-full" onChange={(e) => setForm({ ...form, feedback: e.target.value })} />
                <button type="submit" className="btn btn-success w-full">Save Performance</button>
            </form>

            <table className="table table-zebra w-full">
                <thead>
                    <tr><th>Driver</th><th>Month</th><th>Attendance</th><th>Feedback</th></tr>
                </thead>
                <tbody>
                    {records.map((r) => (
                        <tr key={r.id}>
                            <td>{r.drv_name}</td><td>{r.month}</td><td>{r.attendance}</td><td>{r.feedback}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}