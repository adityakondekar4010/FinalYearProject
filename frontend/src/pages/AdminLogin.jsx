import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function AdminLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        try {
            const res = await api.post('/user/signin', { email, password })
            if (res.data.status === 'Succes') {
                const user = res.data.data
                if (user.is_superuser) {
                    sessionStorage.setItem('token', user.token)
                    sessionStorage.setItem('user', JSON.stringify(user))
                    navigate('/admin')
                } else {
                    setError('You are not authorized to access the admin panel.')
                }
            } else {
                setError(res.data.error)
            }
        } catch (err) {
            setError('Server error. Make sure backend is running.')
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-10 card bg-base-100 shadow-md">
            <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
            {error && <div className="alert alert-error mb-4">{error}</div>}
            <form onSubmit={handleLogin}>
                <div className="m-2 p-2">
                    <label className="floating-label">
                        <span>Email</span>
                        <input type="email" placeholder="admin@site.com" className="input input-md w-full"
                            value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                </div>
                <div className="m-2 p-2">
                    <label className="floating-label">
                        <span>Password</span>
                        <input type="password" placeholder="*******" className="input input-md w-full"
                            value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </label>
                </div>
                <div className="m-2 p-2">
                    <button type="submit" className="btn btn-success w-full">Login</button>
                </div>
            </form>
        </div>
    )
}