import { useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function PassPayment() {
    const { passId } = useParams()
    const { state } = useLocation()
    const [paymentStatus, setPaymentStatus] = useState('Success')
    const navigate = useNavigate()

    async function handlePayment(e) {
        e.preventDefault()
        const transaction_id = 'TXN' + Date.now()
        const res = await api.post(`/booking/pass/payment/${passId}`, {
            payment_status: paymentStatus,
            transaction_id
        })
        if (res.data.status === 'Succes') {
            if (paymentStatus === 'Success') {
                navigate('/pass-confirmation', {
                    state: {
                        pass: state?.pass,
                        transaction_id,
                        qr_code_data: res.data.data.qr_code_data
                    }
                })
            } else {
                alert('Payment failed. Please try again.')
            }
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-10 card bg-base-100 shadow-md">
            <h1 className="text-2xl font-bold mb-4 text-center">Pass Payment</h1>
            {state?.pass && (
                <div className="bg-base-200 p-4 rounded-lg mb-4 space-y-1">
                    <p><strong>Pass Type:</strong> {state.pass.pass_type}</p>
                    <p><strong>Valid From:</strong> {state.pass.start_date}</p>
                    <p><strong>Valid To:</strong> {state.pass.end_date}</p>
                    <p><strong>Amount:</strong> ₹{state.pass.total_amount}</p>
                </div>
            )}
            <form onSubmit={handlePayment} className="space-y-4">
                <select className="select select-bordered w-full" value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
                    <option value="Success">Success</option>
                    <option value="Failed">Failed</option>
                </select>
                <button type="submit" className="btn btn-success w-full">Submit Payment</button>
            </form>
        </div>
    )
}