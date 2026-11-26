import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function UpdateUser() {
    const { uid } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({ name: '', email: '', mobile: '' })

    async function handleUpdate(e) {
        e.preventDefault()
        const res = await api.put(`/user/${uid}`, form)
        if (res.data.status === 'Succes') {
            alert('User updated!')
            navigate('/admin')
        } else {
            alert(res.data.error)
        }
    }

    async function updateRole(is_superuser, is_staff) {
        const res = await api.put(`/user/role/${uid}`, { is_superuser, is_staff })
        if (res.data.status === 'Succes') {
            alert('User role updated!')
        } else {
            alert(res.data.error)
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-8 card bg-base-100 shadow-md space-y-6">
            <h1 className="text-2xl font-bold">Update User #{uid}</h1>

            <form onSubmit={handleUpdate} className="space-y-4">
                <input placeholder="Name" className="input input-md w-full" onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <input type="email" placeholder="Email" className="input input-md w-full" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <input placeholder="Mobile" className="input input-md w-full" onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                <button type="submit" className="btn btn-success w-full">Update Details</button>
            </form>

            <div className="flex flex-wrap gap-2">
                <button onClick={() => updateRole(1, 1)} className="btn btn-success btn-sm">Make Superuser</button>
                <button onClick={() => updateRole(0, 0)} className="btn btn-error btn-sm">Remove Superuser</button>
                <button onClick={() => updateRole(0, 1)} className="btn btn-info btn-sm">Make Staff</button>
            </div>
        </div>
    )
}