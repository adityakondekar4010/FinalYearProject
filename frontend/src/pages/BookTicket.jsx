import { useState } from 'react'
import api from '../utils/api'

export default function BookTicket() {
    const [form, setForm] = useState({
        full_name: '', aadhaar_number: '', bus_number: '', email: '', date_of_journey: ''
    })
    const [qrCode, setQrCode] = useState(null)

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!/^\d{12}$/.test(form.aadhaar_number)) {
            alert('Please enter a valid 12-digit Aadhaar number without spaces.')
            return
        }
        const res = await api.post('/booking/ticket', form)
        if (res.data.status === 'Succes') {
            setQrCode(res.data.data.qr_code)
            alert('Ticket booked successfully!')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Book Your Bus Ticket</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="full_name" placeholder="Full Name" className="input input-md w-full" onChange={handleChange} required />
                <input name="aadhaar_number" placeholder="12-digit Aadhaar Number" maxLength="12" className="input input-md w-full" onChange={handleChange} required />
                <input name="bus_number" placeholder="Bus Number" className="input input-md w-full" onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email Address" className="input input-md w-full" onChange={handleChange} required />
                <input name="date_of_journey" type="date" className="input input-md w-full" onChange={handleChange} required />
                <button type="submit" className="btn btn-success w-full">Book Ticket</button>
            </form>

            {qrCode && (
                <div className="mt-6 text-center">
                    <h2 className="text-lg font-semibold mb-2">Your Ticket QR Code</h2>
                    <img src={qrCode} alt="Ticket QR" className="mx-auto w-48 h-48" />
                </div>
            )}
        </div>
    )
}