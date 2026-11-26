import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function UpdateBus() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        Bus_no: '', From: '', Destination: '', time: '', route: '', stops: '', Fare: ''
    })

    useEffect(() => {
        async function loadBus() {
            const res = await api.get(`/bus/${id}`)
            if (res.data.status === 'Succes' && res.data.data) {
                setForm(res.data.data)
            }
        }
        loadBus()
    }, [id])

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const res = await api.put(`/bus/${id}`, form)
        if (res.data.status === 'Succes') {
            alert('Bus updated successfully!')
            navigate('/admin')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Update Bus - {form.Bus_no}</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="Bus_no" value={form.Bus_no || ''} placeholder="Bus No" className="input input-md w-full" onChange={handleChange} required />
                <input name="From" value={form.From || ''} placeholder="From" className="input input-md w-full" onChange={handleChange} required />
                <input name="Destination" value={form.Destination || ''} placeholder="Destination" className="input input-md w-full" onChange={handleChange} required />
                <input name="time" type="time" value={form.time || ''} className="input input-md w-full" onChange={handleChange} required />
                <input name="route" value={form.route || ''} placeholder="Route" className="input input-md w-full" onChange={handleChange} required />
                <input name="stops" value={form.stops || ''} placeholder="Stops" className="input input-md w-full" onChange={handleChange} required />
                <input name="Fare" type="number" value={form.Fare || ''} placeholder="Fare" className="input input-md w-full" onChange={handleChange} required />
                <button type="submit" className="btn btn-success w-full">Update Bus</button>
            </form>
        </div>
    )
}