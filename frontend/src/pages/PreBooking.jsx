import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function PreBooking() {
    const [form, setForm] = useState({
        source: '', destination: '', num_persons: 1, gender: 'Male', aadhaar_number: ''
    })
    const navigate = useNavigate()

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (form.aadhaar_number && !/^\d{12}$/.test(form.aadhaar_number)) {
            alert('Please enter a valid 12-digit Aadhaar number.')
            return
        }

        const res = await api.post('/booking/pre-booking', form)
        if (res.data.status === 'Succes') {
            navigate(`/payment/${res.data.data.booking_id}`)
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-8 card bg-base-100 shadow-md">
            <h1 className="text-2xl font-bold mb-4 text-center">Pre-Booking Form</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="source" placeholder="Source" className="input input-md w-full" onChange={handleChange} required />
                <input name="destination" placeholder="Destination" className="input input-md w-full" onChange={handleChange} required />
                <input name="num_persons" type="number" min="1" value={form.num_persons} className="input input-md w-full" onChange={handleChange} required />
                <select name="gender" value={form.gender} className="select select-bordered w-full" onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
                <input name="aadhaar_number" maxLength="12" placeholder="12-digit Aadhaar Number" className="input input-md w-full" onChange={handleChange} required />
                <button type="submit" className="btn btn-success w-full">Proceed to Payment</button>
            </form>
        </div>
    )
}