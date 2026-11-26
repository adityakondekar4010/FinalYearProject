import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api'

const CITIES = ['Mumbai', 'Pune', 'Pandharpur', 'Nashik', 'Solapur', 'Mangalvedha', 'Kolhapur']

export default function SearchDashboard() {
    const [buses, setBuses] = useState([])
    const [drivers, setDrivers] = useState([])
    const [searchResults, setSearchResults] = useState([])
    const [fromCity, setFromCity] = useState('')
    const [toCity, setToCity] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        async function loadAll() {
            const busRes = await api.get('/bus')
            const drvRes = await api.get('/driver')
            if (busRes.data.status === 'Succes') setBuses(busRes.data.data)
            if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
        }
        loadAll()
    }, [])

    async function handleSearch(e) {
        e.preventDefault()
        const res = await api.post('/bus/search', { From: fromCity, Destination: toCity })
        if (res.data.status === 'Succes') setSearchResults(res.data.data)
    }

    function logout() {
        sessionStorage.clear()
        navigate('/signin')
    }

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-10">
            <div className="navbar bg-base-200 rounded-lg px-4">
                <div className="flex-1 font-bold text-xl">Bus Booking System</div>
                <div className="space-x-2">
                    <Link to="/book-ticket" className="btn btn-sm btn-primary">Book Ticket</Link>
                    <Link to="/booking-history" className="btn btn-sm">History</Link>
                    <Link to="/faq" className="btn btn-sm">FAQ</Link>
                    <button onClick={logout} className="btn btn-sm btn-error">Logout</button>
                </div>
            </div>

            <div className="stats shadow w-full">
                <div className="stat"><div className="stat-title">Total Buses</div><div className="stat-value">{buses.length}</div></div>
                <div className="stat"><div className="stat-title">Total Drivers</div><div className="stat-value">{drivers.length}</div></div>
                <div className="stat"><div className="stat-title">Total Schedules</div><div className="stat-value">{buses.length}</div></div>
            </div>

            <form onSubmit={handleSearch} className="flex flex-wrap gap-4 items-center justify-center bg-base-200 p-4 rounded-lg">
                <select className="select select-bordered" value={fromCity} onChange={(e) => setFromCity(e.target.value)} required>
                    <option value="">From</option>
                    {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="select select-bordered" value={toCity} onChange={(e) => setToCity(e.target.value)} required>
                    <option value="">Destination</option>
                    {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="submit" className="btn btn-success">Search Bus</button>
            </form>

            {searchResults.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold mb-2">Search Results</h2>
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr><th>Bus No</th><th>From</th><th>Destination</th><th>Time</th><th>Fare</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                            {searchResults.map((b) => (
                                <tr key={b.id}>
                                    <td>{b.Bus_no}</td><td>{b.From}</td><td>{b.Destination}</td>
                                    <td>{b.time}</td><td>₹{b.Fare}</td>
                                    <td><Link to="/book-ticket" className="btn btn-warning btn-xs">Book</Link></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div>
                <h2 className="text-xl font-bold mb-2">All Schedules</h2>
                <table className="table table-zebra w-full">
                    <thead>
                        <tr><th>Bus No</th><th>From</th><th>Destination</th><th>Time</th><th>Details</th></tr>
                    </thead>
                    <tbody>
                        {buses.map((b) => (
                            <tr key={b.id}>
                                <td>{b.Bus_no}</td><td>{b.From}</td><td>{b.Destination}</td><td>{b.time}</td>
                                <td className="space-x-2">
                                    <Link to={`/bus/${b.id}`} className="btn btn-info btn-xs">Details</Link>
                                    <Link to="/book-ticket" className="btn btn-warning btn-xs">Book</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Drivers</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {drivers.map((d) => (
                        <div key={d.id} className="card bg-base-100 shadow-md p-4 text-center">
                            <h3 className="font-bold text-lg">{d.drv_name}</h3>
                            <p className="text-sm text-gray-500">Rating: {d.rating} / 5</p>
                            <Link to={`/driver/${d.id}`} className="btn btn-outline btn-sm mt-3">View Details</Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}