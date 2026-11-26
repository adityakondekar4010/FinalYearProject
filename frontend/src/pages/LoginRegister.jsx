import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function LoginRegister() {
    const [isLogin, setIsLogin] = useState(true)
    const [form, setForm] = useState({ name: '', email: '', password: '', mobile: '' })
    const navigate = useNavigate()

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (isLogin) {
            const res = await api.post('/user/signin', { email: form.email, password: form.password })
            if (res.data.status === 'Succes') {
                const user = res.data.data
                sessionStorage.setItem('token', user.token)
                sessionStorage.setItem('user', JSON.stringify(user))
                navigate(user.is_superuser ? '/admin' : '/search')
            } else {
                alert(res.data.error)
            }
        } else {
            const res = await api.post('/user/signup', form)
            if (res.data.status === 'Succes') {
                alert('Registration successful! Please login.')
                setIsLogin(true)
            } else {
                alert(res.data.error)
            }
        }
    }

    return (
        <div className="w-3xl mx-auto p-6 mt-10 card bg-base-100 shadow-md">
            <div className="tabs tabs-boxed mb-6 justify-center">
                <button className={`tab ${isLogin ? 'tab-active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
                <button className={`tab ${!isLogin ? 'tab-active' : ''}`} onClick={() => setIsLogin(false)}>Register</button>
            </div>

            <h1 className="text-2xl font-bold mb-4 text-center">{isLogin ? 'User Signin' : 'User Signup'}</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                    <label className="floating-label">
                        <span>Name</span>
                        <input name="name" placeholder="Full Name" className="input input-md w-full" onChange={handleChange} required />
                    </label>
                )}

                <label className="floating-label">
                    <span>Email</span>
                    <input name="email" type="email" placeholder="mail@site.com" className="input input-md w-full" onChange={handleChange} required />
                </label>

                <label className="floating-label">
                    <span>Password</span>
                    <input name="password" type="password" placeholder="*******" className="input input-md w-full" onChange={handleChange} required />
                </label>

                {!isLogin && (
                    <label className="floating-label">
                        <span>Mobile</span>
                        <input name="mobile" placeholder="Mobile Number" className="input input-md w-full" onChange={handleChange} required />
                    </label>
                )}

                <button type="submit" className="btn btn-success w-full">
                    {isLogin ? 'Signin' : 'Register'}
                </button>
            </form>
        </div>
    )
}