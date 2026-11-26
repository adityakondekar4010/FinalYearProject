import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

export default function AdminDashboard() {
    const [buses, setBuses] = useState([])
    const [drivers, setDrivers] = useState([])

    async function loadData() {
        const busRes = await api.get('/bus')
        const drvRes = await api.get('/driver')
        if (busRes.data.status === 'Succes') setBuses(busRes.data.data)
        if (drvRes.data.status === 'Succes') setDrivers(drvRes.data.data)
    }

    useEffect(() => { loadData() }, [])

    async function deleteBus(id) {
        if (window.confirm('Delete this bus?')) {
            await api.delete(`/bus/${id}`)
            loadData()
        }
    }

    async function deleteDriver(id) {
        if (window.confirm('Delete this driver?')) {
            await api.delete(`/driver/${id}`)
            loadData()
        }
    }

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <div className="space-x-2">
                    <Link to="/add-bus" className="btn btn-info btn-sm">Add Bus</Link>
                    <Link to="/add-driver" className="btn btn-info btn-sm">Add Driver</Link>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Running Buses ({buses.length})</h2>
                <table className="table table-zebra w-full">
                    <thead>
                        <tr><th>ID</th><th>Bus No</th><th>From</th><th>Destination</th><th>Fare</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {buses.map((b) => (
                            <tr key={b.id}>
                                <td>{b.id}</td><td>{b.Bus_no}</td><td>{b.From}</td>
                                <td>{b.Destination}</td><td>₹{b.Fare}</td>
                                <td>
                                    <button onClick={() => deleteBus(b.id)} className="btn btn-error btn-xs">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Drivers ({drivers.length})</h2>
                <table className="table table-zebra w-full">
                    <thead>
                        <tr><th>ID</th><th>Name</th><th>Age</th><th>Rating</th><th>Experience</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {drivers.map((d) => (
                            <tr key={d.id}>
                                <td>{d.id}</td><td>{d.drv_name}</td><td>{d.drv_age}</td>
                                <td>{d.rating}</td><td>{d.Experience} mos</td>
                                <td>
                                    <button onClick={() => deleteDriver(d.id)} className="btn btn-error btn-xs">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}