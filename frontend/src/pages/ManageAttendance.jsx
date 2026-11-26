import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function ManageAttendance() {
    const [drivers, setDrivers] = useState([])
    const [records, setRecords] = useState([])
    const [form, setForm] = useState({ driver_id: '', date: '', status: 'Present' })

    async function loadData() {
        const drvRes = await api.get('/driver')
        const attRes = await api.get('/hr/attendance')
        if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
        if (attRes.data.status === 'Succes') setRecords(attRes.data.data)
    }

    useEffect(() => { loadData() }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.post('/hr/attendance', form)
        if (res.data.status === 'Succes') {
            alert('Attendance saved!')
            loadData()
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Manage Attendance</h1>
                <Link to="/admin" className="btn btn-sm">Back to Admin</Link>
            </div>

            <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md p-6 space-y-4">
                <input type="date" className="input input-md w-full" onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                <select className="select select-bordered w-full" onChange={(e) => setForm({ ...form, driver_id: e.target.value })} required>
                    <option value="">Select Driver</option>
                    {drivers.map((d) => <option key={d.id} value={d.id}>{d.drv_name}</option>)}
                </select>
                <select className="select select-bordered w-full" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="On Leave">On Leave</option>
                </select>
                <button type="submit" className="btn btn-success w-full">Save Attendance</button>
            </form>

            <table className="table table-zebra w-full">
                <thead>
                    <tr><th>Date</th><th>Status</th><th>Driver</th></tr>
                </thead>
                <tbody>
                    {records.map((r) => (
                        <tr key={r.id}>
                            <td>{r.date?.slice(0, 10)}</td><td>{r.status}</td><td>{r.drv_name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}