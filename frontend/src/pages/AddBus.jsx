import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function AddBus() {
    const [form, setForm] = useState({
        Bus_no: '', From: '', Destination: '', time: '', route: '', stops: '', Fare: ''
    })
    const [busImage, setBusImage] = useState(null)
    const navigate = useNavigate()

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const formData = new FormData()
        Object.keys(form).forEach((key) => formData.append(key, form[key]))
        if (busImage) formData.append('bus_image', busImage)

        const res = await api.post('/bus/add', formData)
        if (res.data.status === 'Succes') {
            alert('Bus added successfully!')
            navigate('/admin')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Add Bus</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="Bus_no" placeholder="Bus No" className="input input-md w-full" onChange={handleChange} required />
                <input name="From" placeholder="From" className="input input-md w-full" onChange={handleChange} required />
                <input name="Destination" placeholder="Destination" className="input input-md w-full" onChange={handleChange} required />
                <input name="time" type="time" className="input input-md w-full" onChange={handleChange} required />
                <input name="route" placeholder="Route" className="input input-md w-full" onChange={handleChange} required />
                <input name="stops" placeholder="Stops" className="input input-md w-full" onChange={handleChange} required />
                <input name="Fare" type="number" placeholder="Fare" className="input input-md w-full" onChange={handleChange} required />
                <input type="file" className="file-input w-full" onChange={(e) => setBusImage(e.target.files[0])} />
                <button type="submit" className="btn btn-success w-full">Add Bus</button>
            </form>
        </div>
    )
}