import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import LoginRegister from './pages/LoginRegister'
import AdminLogin from './pages/AdminLogin'
import SearchDashboard from './pages/SearchDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AddBus from './pages/AddBus'
import AddDriver from './pages/AddDriver'
import UpdateBus from './pages/UpdateBus'
import UpdateDriver from './pages/UpdateDriver'
import UpdateUser from './pages/UpdateUser'
import BusDetails from './pages/BusDetails'
import DriverDetails from './pages/DriverDetails'
import BookTicket from './pages/BookTicket'
import PreBooking from './pages/PreBooking'
import PaymentGateway from './pages/PaymentGateway'
import BookingHistory from './pages/BookingHistory'
import BookingSuccess from './pages/BookingSuccess'
import PassPurchase from './pages/PassPurchase'
import PassPayment from './pages/PassPayment'
import PassConfirmation from './pages/PassConfirmation'
import ManagePayroll from './pages/ManagePayroll'
import ManageAttendance from './pages/ManageAttendance'
import ManagePerformance from './pages/ManagePerformance'
import ManageSchedule from './pages/ManageSchedule'
import Profile from './pages/Profile'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Terms from './pages/Terms'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signin" element={<LoginRegister />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/search" element={<SearchDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/add-bus" element={<AddBus />} />
                <Route path="/add-driver" element={<AddDriver />} />
                <Route path="/update-bus/:id" element={<UpdateBus />} />
                <Route path="/update-driver/:id" element={<UpdateDriver />} />
                <Route path="/update-user/:uid" element={<UpdateUser />} />
                <Route path="/bus/:id" element={<BusDetails />} />
                <Route path="/driver/:id" element={<DriverDetails />} />
                <Route path="/book-ticket" element={<BookTicket />} />
                <Route path="/pre-booking" element={<PreBooking />} />
                <Route path="/payment/:bookingId" element={<PaymentGateway />} />
                <Route path="/booking-history" element={<BookingHistory />} />
                <Route path="/booking-success" element={<BookingSuccess />} />
                <Route path="/pass-purchase" element={<PassPurchase />} />
                <Route path="/pass-payment/:passId" element={<PassPayment />} />
                <Route path="/pass-confirmation" element={<PassConfirmation />} />
                <Route path="/manage-payroll" element={<ManagePayroll />} />
                <Route path="/manage-attendance" element={<ManageAttendance />} />
                <Route path="/manage-performance" element={<ManagePerformance />} />
                <Route path="/manage-schedule" element={<ManageSchedule />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/terms" element={<Terms />} />
            </Routes>
        </BrowserRouter>
    )
}