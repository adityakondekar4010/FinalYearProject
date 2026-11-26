import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function UpdateDriver() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        drv_name: '', drv_age: '', rating: '', trips: '', route: '', Experience: ''
    })

    useEffect(() => {
        async function loadDriver() {
            const res = await api.get(`/driver/${id}`)
            if (res.data.status === 'Succes' && res.data.data) {
                setForm(res.data.data)
            }
        }
        loadDriver()
    }, [id])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.put(`/driver/${id}`, form)
        if (res.data.status === 'Succes') {
            alert('Driver updated successfully!')
            navigate('/admin')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Update Driver - {form.drv_name}</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="drv_name" value={form.drv_name || ''} placeholder="Driver Name" className="input input-md w-full" onChange={handleChange} required />
                <input name="drv_age" type="number" value={form.drv_age || ''} placeholder="Driver Age" className="input input-md w-full" onChange={handleChange} required />
                <input name="rating" type="number" value={form.rating || ''} placeholder="Rating (?/5)" className="input input-md w-full" onChange={handleChange} required />
                <input name="trips" type="number" value={form.trips || ''} placeholder="Trips" className="input input-md w-full" onChange={handleChange} required />
                <input name="route" value={form.route || ''} placeholder="Route" className="input input-md w-full" onChange={handleChange} required />
                <input name="Experience" type="number" value={form.Experience || ''} placeholder="Experience (Months)" className="input input-md w-full" onChange={handleChange} required />
                <button type="submit" className="btn btn-success w-full">Update Driver</button>
            </form>
        </div>
    )
}