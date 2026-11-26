// built in modules
const fs = require('fs/promises')

// third party modules
const express = require('express')
const multer = require('multer')

// user defined modules
const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()
const upload = multer({ dest: 'images' })

// Get all buses
router.get('/', async (req, res) => {
    const sql = 'SELECT * FROM bus_schedules'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Search buses by From & Destination
router.post('/search', async (req, res) => {
    const { From, Destination } = req.body
    const sql = 'SELECT * FROM bus_schedules WHERE `From` = ? AND Destination = ?'
    try {
        const data = await pool.query(sql, [From, Destination])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Single bus details
router.get('/:id', async (req, res) => {
    const sql = 'SELECT * FROM bus_schedules WHERE id = ?'
    try {
        const data = await pool.query(sql, [req.params.id])
        res.send(result.createSuccessResult(data[0][0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Add bus with image upload
router.post('/add', upload.single('bus_image'), async (req, res) => {
    const { Bus_no, From, Destination, time, route, Fare, stops } = req.body
    const sql = 'INSERT INTO bus_schedules(Bus_no, `From`, Destination, time, route, Fare, stops, bus_image) VALUES(?, ?, ?, ?, ?, ?, ?, ?)'
    try {
        let imageName = null
        if (req.file) {
            const { originalname, destination, path } = req.file
            await fs.rename(path, destination + '/' + originalname)
            imageName = originalname
        }
        const data = await pool.query(sql, [Bus_no, From, Destination, time, route, Fare, stops, imageName])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Update bus
router.put('/:id', async (req, res) => {
    const { Bus_no, From, Destination, time, route, Fare, stops } = req.body
    const sql = 'UPDATE bus_schedules SET Bus_no = ?, `From` = ?, Destination = ?, time = ?, route = ?, Fare = ?, stops = ? WHERE id = ?'
    try {
        const data = await pool.query(sql, [Bus_no, From, Destination, time, route, Fare, stops, req.params.id])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Delete bus
router.delete('/:id', async (req, res) => {
    const sql = 'DELETE FROM bus_schedules WHERE id = ?'
    try {
        const data = await pool.query(sql, [req.params.id])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

module.exports = router