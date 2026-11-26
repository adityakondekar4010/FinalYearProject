import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function AddDriver() {
    const [form, setForm] = useState({
        drv_name: '', drv_age: '', rating: '', trips: '', route: '', Experience: ''
    })
    const [drvImage, setDrvImage] = useState(null)
    const navigate = useNavigate()

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const formData = new FormData()
        Object.keys(form).forEach((key) => formData.append(key, form[key]))
        if (drvImage) formData.append('drv_image', drvImage)

        const res = await api.post('/driver/add', formData)
        if (res.data.status === 'Succes') {
            alert('Driver added successfully!')
            navigate('/admin')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Add Driver</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="drv_name" placeholder="Driver Name" className="input input-md w-full" onChange={handleChange} required />
                <input name="drv_age" type="number" placeholder="Driver Age" className="input input-md w-full" onChange={handleChange} required />
                <input name="rating" type="number" placeholder="Ratings (?/5)" className="input input-md w-full" onChange={handleChange} required />
                <input name="trips" type="number" placeholder="Trips" className="input input-md w-full" onChange={handleChange} required />
                <input name="route" placeholder="Route" className="input input-md w-full" onChange={handleChange} required />
                <input name="Experience" type="number" placeholder="Experience (Months)" className="input input-md w-full" onChange={handleChange} required />
                <input type="file" className="file-input w-full" onChange={(e) => setDrvImage(e.target.files[0])} />
                <button type="submit" className="btn btn-success w-full">Add Driver</button>
            </form>
        </div>
    )
}