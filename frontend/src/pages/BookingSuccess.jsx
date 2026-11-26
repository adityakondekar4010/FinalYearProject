import { useLocation, Link } from 'react-router-dom'

export default function BookingSuccess() {
    const { state } = useLocation()
    const booking = state?.booking
    const qrCode = state?.qr_code_base64

    if (!booking) {
        return (
            <div className="p-6 text-center">
                <p>No booking data found.</p>
                <Link to="/search" className="btn btn-primary mt-4">Back to Search</Link>
            </div>
        )
    }

    return (
        <div className="max-w-xl mx-auto p-6 mt-10 card bg-base-100 shadow-lg text-center">
            <h2 className="text-3xl font-bold text-success mb-4">Booking Successful</h2>
            <div className="space-y-2 text-left bg-base-200 p-4 rounded-lg">
                <p><strong>Booking ID:</strong> {booking.id}</p>
                <p><strong>Source:</strong> {booking.source}</p>
                <p><strong>Destination:</strong> {booking.destination}</p>
                <p><strong>Total Fare:</strong> ₹{booking.total_fare}</p>
                <p><strong>Payment Status:</strong> {booking.payment_status}</p>
            </div>

            {qrCode && (
                <div className="my-6">
                    <h3 className="text-lg font-semibold mb-2">QR Code</h3>
                    <img src={qrCode} alt="Booking QR Code" className="mx-auto w-48 h-48 border-4 border-success rounded-lg" />
                </div>
            )}

            <Link to="/search" className="btn btn-success">Back to Homepage</Link>
        </div>
    )
}