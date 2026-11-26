import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../utils/api'

export default function DriverDetails() {
    const { id } = useParams()
    const [driver, setDriver] = useState(null)

    useEffect(() => {
        async function loadDriver() {
            const res = await api.get(`/driver/${id}`)
            if (res.data.status === 'Succes') {
                setDriver(res.data.data)
            }
        }
        loadDriver()
    }, [id])

    if (!driver) return <div className="p-6 text-center">Loading driver details...</div>

    const imageUrl = driver.drv_image
        ? `http://localhost:4000/images/${driver.drv_image}`
        : '/assets/driver_logo.jpg'

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6">
            <video autoPlay muted loop className="fixed inset-0 w-full h-full object-cover -z-10">
                <source src="/assets/bus.mp4" type="video/mp4" />
            </video>

            <div className="card bg-black/60 text-white max-w-md w-full p-6 text-center shadow-xl">
                <img src={imageUrl} alt={driver.drv_name} className="rounded-lg mx-auto w-48 h-48 object-cover mb-4" />
                <h1 className="text-2xl font-bold mb-2">{driver.drv_name}</h1>
                <p>Age: {driver.drv_age}</p>
                <p>Rating: {driver.rating} / 5</p>
                <p>Experience: {driver.Experience} months</p>
                <p>Trips: {driver.trips}</p>
                <p>Route: {driver.route}</p>
            </div>
        </div>
    )
}