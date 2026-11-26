import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function BookingHistory() {
    const [tickets, setTickets] = useState([])

    useEffect(() => {
        async function loadHistory() {
            const res = await api.get('/booking/history')
            if (res.data.status === 'Succes') {
                setTickets(res.data.data)
            }
        }
        loadHistory()
    }, [])

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Booking History</h1>
                <Link to="/search" className="btn btn-success btn-sm">Back to Dashboard</Link>
            </div>

            <div className="overflow-x-auto bg-base-100 shadow-md rounded-lg">
                <table className="table table-zebra w-full">
                    <thead>
                        <tr>
                            <th>Ticket ID</th>
                            <th>Full Name</th>
                            <th>Bus Number</th>
                            <th>Date of Journey</th>
                            <th>QR Code</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.length > 0 ? (
                            tickets.map((t) => (
                                <tr key={t.id}>
                                    <td>{t.id}</td>
                                    <td>{t.full_name}</td>
                                    <td>{t.bus_number}</td>
                                    <td>{t.date_of_journey?.slice(0, 10)}</td>
                                    <td>
                                        {t.qr_code ? (
                                            <img src={t.qr_code} alt="QR" className="w-16 h-16" />
                                        ) : (
                                            'No QR'
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">No Booking History Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}