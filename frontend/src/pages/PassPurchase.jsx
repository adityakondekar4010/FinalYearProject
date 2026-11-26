import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

const PASS_PRICES = {
    monthly: 500,
    yearly: 5000,
    student: 300,
    elderly: 200,
    regular: 700
}

export default function PassPurchase() {
    const [form, setForm] = useState({
        pass_type: '', start_date: '', end_date: '', total_amount: 0, aadhaar_number: ''
    })
    const navigate = useNavigate()

    function handleTypeChange(e) {
        const type = e.target.value
        setForm({ ...form, pass_type: type, total_amount: PASS_PRICES[type] || 0 })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!/^\d{12}$/.test(form.aadhaar_number)) {
            alert('Please enter a valid 12-digit Aadhaar number.')
            return
        }
        if (form.start_date > form.end_date) {
            alert('End date must be after start date.')
            return
        }

        const res = await api.post('/booking/pass', form)
        if (res.data.status === 'Succes') {
            navigate(`/pass-payment/${res.data.data.pass_id}`, { state: { pass: form } })
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-8 card bg-base-100 shadow-md">
            <h1 className="text-2xl font-bold mb-4 text-center">Purchase Your Bus Pass</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <select className="select select-bordered w-full" value={form.pass_type} onChange={handleTypeChange} required>
                    <option value="">Select Pass Type</option>
                    <option value="monthly">Monthly (₹500)</option>
                    <option value="yearly">Yearly (₹5000)</option>
                    <option value="student">Student (₹300)</option>
                    <option value="elderly">Senior Citizen (₹200)</option>
                    <option value="regular">Regular Commuter (₹700)</option>
                </select>
                <input type="date" className="input input-md w-full" onChange={(e) => setForm({ ...form, start_date: e.target.value })} required />
                <input type="date" className="input input-md w-full" onChange={(e) => setForm({ ...form, end_date: e.target.value })} required />
                <input type="number" value={form.total_amount} readOnly className="input input-md w-full bg-base-200" />
                <input type="text" maxLength="12" placeholder="Enter 12-digit Aadhaar number" className="input input-md w-full"
                    onChange={(e) => setForm({ ...form, aadhaar_number: e.target.value })} required />
                <button type="submit" className="btn btn-success w-full">Proceed to Payment</button>
            </form>
        </div>
    )
}