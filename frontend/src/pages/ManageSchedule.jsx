import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function ManageSchedule() {
    const [drivers, setDrivers] = useState([])
    const [schedules, setSchedules] = useState([])
    const [form, setForm] = useState({ driver_id: '', date: '', shift: 'Morning' })

    async function loadData() {
        const drvRes = await api.get('/driver')
        const schRes = await api.get('/hr/schedule')
        if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
        if (schRes.data.status === 'Succes') setSchedules(schRes.data.data)
    }

    useEffect(() => { loadData() }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.post('/hr/schedule', form)
        if (res.data.status === 'Succes') {
            alert('Schedule saved!')
            loadData()
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Manage Work Schedule</h1>
                <Link to="/admin" className="btn btn-sm">Back to Admin</Link>
            </div>

            <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md p-6 space-y-4">
                <select className="select select-bordered w-full" onChange={(e) => setForm({ ...form, driver_id: e.target.value })} required>
                    <option value="">Select Driver</option>
                    {drivers.map((d) => <option key={d.id} value={d.id}>{d.drv_name}</option>)}
                </select>
                <input type="date" className="input input-md w-full" onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                <select className="select select-bordered w-full" value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })}>
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                </select>
                <button type="submit" className="btn btn-success w-full">Save Schedule</button>
            </form>

            <table className="table table-zebra w-full">
                <thead>
                    <tr><th>Driver</th><th>Date</th><th>Shift</th></tr>
                </thead>
                <tbody>
                    {schedules.map((s) => (
                        <tr key={s.id}>
                            <td>{s.drv_name}</td><td>{s.date?.slice(0, 10)}</td><td>{s.shift}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}