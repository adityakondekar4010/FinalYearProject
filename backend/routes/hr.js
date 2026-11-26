// third party modules
const express = require('express')

// user defined modules
const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()

// Payroll
router.get('/payroll', async (req, res) => {
    const sql = 'SELECT p.*, d.drv_name FROM payroll p JOIN bus_drivers d ON p.driver_id = d.id'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/payroll', async (req, res) => {
    const { driver_id, salary, bonus, deductions, pay_date } = req.body
    const sql = 'INSERT INTO payroll(driver_id, salary, bonus, deductions, pay_date) VALUES(?, ?, ?, ?, ?)'
    try {
        const data = await pool.query(sql, [driver_id, salary, bonus, deductions, pay_date])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Work Schedule
router.get('/schedule', async (req, res) => {
    const sql = 'SELECT w.*, d.drv_name FROM work_schedule w JOIN bus_drivers d ON w.driver_id = d.id'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/schedule', async (req, res) => {
    const { driver_id, date, shift } = req.body
    const sql = 'INSERT INTO work_schedule(driver_id, date, shift) VALUES(?, ?, ?)'
    try {
        const data = await pool.query(sql, [driver_id, date, shift])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Performance
router.get('/performance', async (req, res) => {
    const sql = 'SELECT p.*, d.drv_name FROM performance p JOIN bus_drivers d ON p.driver_id = d.id'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/performance', async (req, res) => {
    const { driver_id, month, attendance, feedback } = req.body
    const sql = 'INSERT INTO performance(driver_id, month, attendance, feedback) VALUES(?, ?, ?, ?)'
    try {
        const data = await pool.query(sql, [driver_id, month, attendance, feedback])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Attendance
router.get('/attendance', async (req, res) => {
    const sql = 'SELECT a.*, d.drv_name FROM attendance a JOIN bus_drivers d ON a.driver_id = d.id'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/attendance', async (req, res) => {
    const { driver_id, date, status } = req.body
    const sql = 'INSERT INTO attendance(driver_id, date, status) VALUES(?, ?, ?)'
    try {
        const data = await pool.query(sql, [driver_id, date, status])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

module.exports = router