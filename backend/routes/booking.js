// third party modules
const express = require('express')
const QRCode = require('qrcode')

// user defined modules
const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()

// Pre-booking (calculates fare and creates Pending booking)
router.post('/pre-booking', async (req, res) => {
    const { source, destination, num_persons, gender, bus_number, seat_info, time, route } = req.body
    const base_fare = 100
    const fare_per_person = 50
    const gender_fare = gender === 'Female' ? 10 : 0
    const total_fare = base_fare + (num_persons * fare_per_person) + gender_fare

    const sql = `INSERT INTO booking(source, destination, total_fare, num_persons, gender, payment_status, bus_number, seat_info, time, route)
                 VALUES(?, ?, ?, ?, ?, 'Pending', ?, ?, ?, ?)`
    try {
        const data = await pool.query(sql, [source, destination, total_fare, num_persons, gender, bus_number, seat_info, time, route])
        res.send(result.createSuccessResult({ booking_id: data[0].insertId, total_fare }))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Update payment status & return QR code
router.post('/payment/:booking_id', async (req, res) => {
    const { payment_status } = req.body
    const sqlUpdate = 'UPDATE booking SET payment_status = ? WHERE id = ?'
    const sqlSelect = 'SELECT * FROM booking WHERE id = ?'
    try {
        await pool.query(sqlUpdate, [payment_status, req.params.booking_id])
        const data = await pool.query(sqlSelect, [req.params.booking_id])
        const booking = data[0][0]

        let qr_code_base64 = null
        if (payment_status === 'Success' && booking) {
            const qrData = `Booking ID: ${booking.id}, Source: ${booking.source}, Destination: ${booking.destination}, Total Fare: ${booking.total_fare}, Seats: ${booking.num_persons}`
            qr_code_base64 = await QRCode.toDataURL(qrData)
        }
        res.send(result.createSuccessResult({ booking, qr_code_base64 }))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Book Ticket with QR
router.post('/ticket', async (req, res) => {
    const { full_name, aadhaar_number, bus_number, date_of_journey } = req.body
    const sql = 'INSERT INTO ticket(user_id, full_name, aadhaar_number, bus_number, date_of_journey, qr_code) VALUES(?, ?, ?, ?, ?, ?)'
    try {
        const ticketData = `Name: ${full_name}\nBus Number: ${bus_number}\nDate: ${date_of_journey}`
        const qrCodeBase64 = await QRCode.toDataURL(ticketData)
        const data = await pool.query(sql, [req.headers.uid, full_name, aadhaar_number, bus_number, date_of_journey, qrCodeBase64])
        res.send(result.createSuccessResult({ ticket_id: data[0].insertId, qr_code: qrCodeBase64 }))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Logged-in user's ticket history
router.get('/history', async (req, res) => {
    const sql = 'SELECT * FROM ticket WHERE user_id = ?'
    try {
        const data = await pool.query(sql, [req.headers.uid])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Purchase Pass
router.post('/pass', async (req, res) => {
    const { pass_type, start_date, end_date, total_amount } = req.body
    const sql = `INSERT INTO pass_new(user_id, pass_type, start_date, end_date, total_amount, payment_status)
                 VALUES(?, ?, ?, ?, ?, 'Pending')`
    try {
        const data = await pool.query(sql, [req.headers.uid, pass_type, start_date, end_date, total_amount])
        res.send(result.createSuccessResult({ pass_id: data[0].insertId }))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Pay for Pass & generate QR
router.post('/pass/payment/:pass_id', async (req, res) => {
    const { payment_status, transaction_id } = req.body
    try {
        const selectData = await pool.query('SELECT * FROM pass_new WHERE id = ?', [req.params.pass_id])
        const passObj = selectData[0][0]

        let qrCodeData = null
        if (payment_status === 'Success' && passObj) {
            const qrText = `Pass ID: ${passObj.id}, Type: ${passObj.pass_type}, Validity: ${passObj.start_date} to ${passObj.end_date}, Amount: ${passObj.total_amount}`
            qrCodeData = await QRCode.toDataURL(qrText)
        }

        const sqlUpdate = 'UPDATE pass_new SET payment_status = ?, transaction_id = ?, qr_code_data = ? WHERE id = ?'
        await pool.query(sqlUpdate, [payment_status, transaction_id, qrCodeData, req.params.pass_id])
        res.send(result.createSuccessResult({ pass_id: req.params.pass_id, payment_status, qr_code_data: qrCodeData }))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

module.exports = router