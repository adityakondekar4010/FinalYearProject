import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../utils/api'

export default function BusDetails() {
    const { id } = useParams()
    const [bus, setBus] = useState(null)

    useEffect(() => {
        async function loadBus() {
            const res = await api.get(`/bus/${id}`)
            if (res.data.status === 'Succes') {
                setBus(res.data.data)
            }
        }
        loadBus()
    }, [id])

    if (!bus) return <div className="p-6 text-center">Loading bus details...</div>

    const imageUrl = bus.bus_image
        ? `http://localhost:4000/images/${bus.bus_image}`
        : '/assets/image1.jpg'

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6">
            <video autoPlay muted loop className="fixed inset-0 w-full h-full object-cover -z-10">
                <source src="/assets/bus.mp4" type="video/mp4" />
            </video>

            <div className="card bg-black/60 text-white max-w-xl w-full p-6 text-center shadow-xl">
                <img src={imageUrl} alt={bus.Bus_no} className="rounded-lg mx-auto max-h-64 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Bus No: {bus.Bus_no}</h2>
                <p>From: {bus.From}</p>
                <p>Destination: {bus.Destination}</p>
                <p>Time: {bus.time}</p>
                <p>Fare: ₹{bus.Fare}</p>
                <p>Stops: {bus.stops}</p>
                <div className="mt-4">
                    <Link to="/book-ticket" className="btn btn-success">Book This Bus</Link>
                </div>
            </div>
        </div>
    )
}