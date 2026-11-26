import { useState } from 'react'

export default function Contact() {
    const [sent, setSent] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        setSent(true)
    }

    return (
        <div className="w-3xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-success mb-2">Contact Us</h1>
            <p className="text-gray-600 mb-6">We're here to help you with all your inquiries.</p>

            {sent && <div className="alert alert-success mb-4">Message sent! We will get back to you soon.</div>}

            <form onSubmit={handleSubmit} className="space-y-4 card bg-base-100 shadow-md p-6">
                <input placeholder="Your Name" className="input input-md w-full" required />
                <input type="email" placeholder="Email Address" className="input input-md w-full" required />
                <input placeholder="Subject" className="input input-md w-full" required />
                <textarea placeholder="Write your message here" className="textarea textarea-bordered w-full" rows="4" required />
                <button type="submit" className="btn btn-success">Send Message</button>
            </form>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-base-200 p-4">
                    <h3 className="font-bold">Customer Support</h3>
                    <p>Email: support@bustickit.com</p>
                    <p>Phone: +1 (123) 456-7890</p>
                </div>
                <div className="card bg-base-200 p-4">
                    <h3 className="font-bold">Our Office</h3>
                    <p>123 BusTickit Street, City, Country</p>
                    <p>Mon - Fri, 9:00 AM - 6:00 PM</p>
                </div>
            </div>
        </div>
    )
}