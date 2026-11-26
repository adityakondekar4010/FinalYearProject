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

router.get('/', async (req, res) => {
    const sql = 'SELECT * FROM bus_drivers'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.get('/:id', async (req, res) => {
    const sql = 'SELECT * FROM bus_drivers WHERE id = ?'
    try {
        const data = await pool.query(sql, [req.params.id])
        res.send(result.createSuccessResult(data[0][0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/add', upload.single('drv_image'), async (req, res) => {
    const { drv_name, drv_age, rating, trips, route, Experience } = req.body
    const sql = 'INSERT INTO bus_drivers(drv_name, drv_age, rating, trips, route, Experience, drv_image) VALUES(?, ?, ?, ?, ?, ?, ?)'
    try {
        let imageName = null
        if (req.file) {
            const { originalname, destination, path } = req.file
            await fs.rename(path, destination + '/' + originalname)
            imageName = originalname
        }
        const data = await pool.query(sql, [drv_name, drv_age, rating, trips, route, Experience, imageName])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.put('/:id', async (req, res) => {
    const { drv_name, drv_age, rating, trips, route, Experience } = req.body
    const sql = 'UPDATE bus_drivers SET drv_name = ?, drv_age = ?, rating = ?, trips = ?, route = ?, Experience = ? WHERE id = ?'
    try {
        const data = await pool.query(sql, [drv_name, drv_age, rating, trips, route, Experience, req.params.id])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.delete('/:id', async (req, res) => {
    const sql = 'DELETE FROM bus_drivers WHERE id = ?'
    try {
        const data = await pool.query(sql, [req.params.id])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

module.exports = router