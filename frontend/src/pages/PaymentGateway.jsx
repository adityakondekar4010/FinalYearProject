import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function PaymentGateway() {
    const { bookingId } = useParams()
    const [method, setMethod] = useState('upi')
    const navigate = useNavigate()

    async function handlePayment(status) {
        const res = await api.post(`/booking/payment/${bookingId}`, {
            payment_status: status,
            payment_method: method
        })
        if (res.data.status === 'Succes') {
            if (status === 'Success') {
                navigate('/booking-success', { state: res.data.data })
            } else {
                alert('Payment is pending. Please complete payment to confirm.')
            }
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-10 card bg-base-100 shadow-md space-y-4">
            <h1 className="text-2xl font-bold text-center text-success">Select Payment Method</h1>
            <select className="select select-bordered w-full" value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="credit_debit">Credit / Debit Card</option>
                <option value="upi">UPI</option>
                <option value="net_banking">Net Banking</option>
            </select>
            <div className="flex gap-4">
                <button onClick={() => handlePayment('Success')} className="btn btn-success flex-1">Simulate Success</button>
                <button onClick={() => handlePayment('Pending')} className="btn btn-warning flex-1">Simulate Pending</button>
            </div>
        </div>
    )
}