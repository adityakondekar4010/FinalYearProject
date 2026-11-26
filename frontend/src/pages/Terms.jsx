import { Link } from 'react-router-dom'

export default function Terms() {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <h1 className="text-3xl font-bold text-center">Terms & Conditions & Privacy Policy</h1>

            <div className="card bg-base-100 shadow-md p-6 space-y-4">
                <section>
                    <h2 className="text-xl font-semibold text-primary">1. Introduction</h2>
                    <p>By using the Bus Ticket Application, you agree to comply with these terms and our privacy policy.</p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold text-primary">2. General Terms of Use</h2>
                    <p>You must be at least 18 years old to use this service and are responsible for maintaining the confidentiality of your account credentials.</p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold text-primary">3. Ticketing, Payment & Passes</h2>
                    <p>All bookings are subject to availability. Passes are non-transferable and valid only for the registered user.</p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold text-primary">4. Privacy & Data Security</h2>
                    <p>Personal details are used strictly for booking verification and QR code generation. We do not share your information with unauthorized third parties.</p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold text-primary">5. Contact</h2>
                    <p>Email: support@busticketapp.com | Phone: 1800-123-4567</p>
                </section>
            </div>

            <div className="text-center">
                <Link to="/" className="btn btn-primary">Back to Homepage</Link>
            </div>
        </div>
    )
}