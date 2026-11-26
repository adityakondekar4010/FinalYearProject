import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function Profile() {
    const [user, setUser] = useState(null)

    useEffect(() => {
        async function loadProfile() {
            const res = await api.get('/user/profile')
            if (res.data.status === 'Succes') {
                setUser(res.data.data)
            }
        }
        loadProfile()
    }, [])

    if (!user) return <div className="p-6 text-center">Loading profile...</div>

    return (
        <div className="max-w-xl mx-auto p-6 mt-10 card bg-base-100 shadow-md space-y-4">
            <div className="flex items-center gap-4">
                <img src="/assets/bus.jpg" alt="Profile" className="w-16 h-16 rounded-full object-cover" />
                <div>
                    <h1 className="text-2xl font-bold">{user.name}</h1>
                    <p className="text-gray-500">User ID: {user.uid}</p>
                </div>
            </div>

            <div className="bg-base-200 p-4 rounded-lg space-y-2">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Mobile:</strong> {user.mobile || 'Not provided'}</p>
                <p><strong>Role:</strong> {user.is_superuser ? 'Admin' : 'Passenger'}</p>
            </div>

            <div className="flex gap-3">
                <Link to="/booking-history" className="btn btn-primary flex-1">Previous Bookings</Link>
                <Link to="/search" className="btn btn-outline flex-1">Back to Dashboard</Link>
            </div>
        </div>
    )
}
