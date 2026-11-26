import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function ManagePayroll() {
    const [drivers, setDrivers] = useState([])
    const [payrolls, setPayrolls] = useState([])
    const [form, setForm] = useState({ driver_id: '', salary: '', bonus: 0, deductions: 0, pay_date: '' })

    async function loadData() {
        const drvRes = await api.get('/driver')
        const payRes = await api.get('/hr/payroll')
        if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
        if (payRes.data.status === 'Succes') setPayrolls(payRes.data.data)
    }

    useEffect(() => { loadData() }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.post('/hr/payroll', form)
        if (res.data.status === 'Succes') {
            alert('Payroll added!')
            loadData()
        }
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Manage Payroll</h1>
                <Link to="/admin" className="btn btn-sm">Back to Admin</Link>
            </div>

            <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md p-6 space-y-4">
                <select className="select select-bordered w-full" onChange={(e) => setForm({ ...form, driver_id: e.target.value })} required>
                    <option value="">Select Driver</option>
                    {drivers.map((d) => <option key={d.id} value={d.id}>{d.drv_name}</option>)}
                </select>
                <input type="number" placeholder="Salary" className="input input-md w-full" onChange={(e) => setForm({ ...form, salary: e.target.value })} required />
                <input type="number" placeholder="Bonus" className="input input-md w-full" onChange={(e) => setForm({ ...form, bonus: e.target.value })} />
                <input type="number" placeholder="Deductions" className="input input-md w-full" onChange={(e) => setForm({ ...form, deductions: e.target.value })} />
                <input type="date" className="input input-md w-full" onChange={(e) => setForm({ ...form, pay_date: e.target.value })} required />
                <button type="submit" className="btn btn-success w-full">Save Payroll</button>
            </form>

            <table className="table table-zebra w-full">
                <thead>
                    <tr><th>Driver</th><th>Salary</th><th>Bonus</th><th>Deductions</th><th>Net Salary</th><th>Pay Date</th></tr>
                </thead>
                <tbody>
                    {payrolls.map((p) => (
                        <tr key={p.id}>
                            <td>{p.drv_name}</td><td>₹{p.salary}</td><td>₹{p.bonus}</td><td>₹{p.deductions}</td>
                            <td>₹{Number(p.salary) + Number(p.bonus) - Number(p.deductions)}</td>
                            <td>{p.pay_date?.slice(0, 10)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}