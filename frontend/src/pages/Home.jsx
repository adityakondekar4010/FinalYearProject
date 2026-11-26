import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">
            <div className="navbar bg-primary text-primary-content px-6">
                <div className="flex-1">
                    <Link to="/" className="text-xl font-bold">Bus Ticket Booking</Link>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/signin">User Login</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/admin-login">Admin Login</Link></li>
                    </ul>
                </div>
            </div>

            <div className="hero bg-blue-600 text-white py-20">
                <div className="hero-content text-center">
                    <div className="max-w-xl">
                        <h1 className="text-4xl font-bold">Plan Your Journey with Ease</h1>
                        <p className="py-4">Book bus tickets quickly and easily with our trusted platform.</p>
                        <Link to="/book-ticket" className="btn btn-warning">Book Now</Link>
                    </div>
                </div>
            </div>

            <section className="py-12 px-6 max-w-6xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-primary mb-8">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card bg-base-100 shadow-md p-6">
                        <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
                        <p className="text-gray-600">Book your tickets online in just a few clicks.</p>
                    </div>
                    <div className="card bg-base-100 shadow-md p-6">
                        <h3 className="text-xl font-bold mb-2">Wide Coverage</h3>
                        <p className="text-gray-600">Travel to destinations across the country.</p>
                    </div>
                    <div className="card bg-base-100 shadow-md p-6">
                        <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
                        <p className="text-gray-600">Your transactions are safe and secure.</p>
                    </div>
                </div>
            </section>

            <section className="bg-base-200 py-12 px-6 text-center">
                <h2 className="text-3xl font-bold text-primary mb-4">How It Works</h2>
                <ol className="list-decimal list-inside max-w-md mx-auto text-left space-y-2 mb-6">
                    <li>Search for available buses by entering your journey details.</li>
                    <li>Select a bus and choose your seat.</li>
                    <li>Make payment to confirm your booking.</li>
                </ol>
                <Link to="/signin" className="btn btn-primary">Get Started</Link>
            </section>

            <footer className="footer footer-center p-4 bg-primary text-primary-content mt-auto">
                <p>&copy; 2025 Bus Ticket Booking. All rights reserved.</p>
            </footer>
        </div>
    )
}