import { useLocation, Link } from 'react-router-dom'

export default function PassConfirmation() {
    const { state } = useLocation()
    const user = JSON.parse(sessionStorage.getItem('user') || '{}')

    if (!state?.qr_code_data) {
        return <div className="p-6 text-center">No pass data found. <Link to="/pass-purchase" className="link">Purchase a pass</Link></div>
    }

    return (
        <div className="max-w-xl mx-auto p-6 mt-10 card bg-base-100 shadow-lg text-center space-y-4">
            <h1 className="text-2xl font-bold text-success">Pass Purchase Successful!</h1>
            <div className="bg-base-200 p-4 rounded-lg text-left space-y-1">
                <p><strong>Pass Holder:</strong> {user.name}</p>
                <p><strong>Pass Type:</strong> {state.pass?.pass_type}</p>
                <p><strong>Total Amount:</strong> ₹{state.pass?.total_amount}</p>
                <p><strong>Transaction ID:</strong> {state.transaction_id}</p>
                <p><strong>Validity:</strong> {state.pass?.start_date} to {state.pass?.end_date}</p>
            </div>

            <img src={state.qr_code_data} alt="Pass QR Code" className="mx-auto w-48 h-48 border-4 border-success rounded-lg" />

            <div className="flex justify-center gap-4">
                <a href={state.qr_code_data} download="pass_qr_code.png" className="btn btn-primary">Download QR Code</a>
                <Link to="/search" className="btn btn-outline">Back to Dashboard</Link>
            </div>
        </div>
    )
}