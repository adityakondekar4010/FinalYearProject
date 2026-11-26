// third party modules
const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// user defined modules
const pool = require('../db/pool')
const result = require('../utils/result')
const config = require('../utils/config')

const router = express.Router()

router.post('/signup', async (req, res) => {
    const { name, email, password, mobile } = req.body
    const sql = 'INSERT INTO user(name, email, password, mobile) VALUES(?, ?, ?, ?)'
    try {
        const hashedPassword = await bcrypt.hash(password, config.SALTROUNDS)
        const data = await pool.query(sql, [name, email, hashedPassword, mobile])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.post('/signin', async (req, res) => {
    const { email, password } = req.body
    const sql = 'SELECT * FROM user WHERE email = ?'
    try {
        const data = await pool.query(sql, [email])
        const user = data[0][0]
        if (user) {
            const isPassword = await bcrypt.compare(password, user.password)
            if (isPassword) {
                const payload = { uid: user.uid, is_superuser: user.is_superuser }
                const token = jwt.sign(payload, config.SECRET)
                const userResponse = {
                    uid: user.uid,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    is_superuser: user.is_superuser,
                    is_staff: user.is_staff,
                    token
                }
                res.send(result.createSuccessResult(userResponse))
            } else {
                res.send(result.createErrorResult('Invalid Password'))
            }
        } else {
            res.send(result.createErrorResult('Invalid Email'))
        }
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

router.get('/profile', async (req, res) => {
    const sql = 'SELECT uid, name, email, mobile, is_superuser, is_staff FROM user WHERE uid = ?'
    try {
        const data = await pool.query(sql, [req.headers.uid])
        res.send(result.createSuccessResult(data[0][0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Admin: get all users
router.get('/all', async (req, res) => {
    const sql = 'SELECT uid, name, email, mobile, is_superuser, is_staff FROM user'
    try {
        const data = await pool.query(sql)
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Admin: update user
router.put('/:uid', async (req, res) => {
    const { name, email, mobile } = req.body
    const sql = 'UPDATE user SET name = ?, email = ?, mobile = ? WHERE uid = ?'
    try {
        const data = await pool.query(sql, [name, email, mobile, req.params.uid])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Admin: toggle superuser or staff status
router.put('/role/:uid', async (req, res) => {
    const { is_superuser, is_staff } = req.body
    const sql = 'UPDATE user SET is_superuser = ?, is_staff = ? WHERE uid = ?'
    try {
        const data = await pool.query(sql, [is_superuser, is_staff, req.params.uid])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

// Admin: delete user
router.delete('/:uid', async (req, res) => {
    const sql = 'DELETE FROM user WHERE uid = ?'
    try {
        const data = await pool.query(sql, [req.params.uid])
        res.send(result.createSuccessResult(data[0]))
    } catch (error) {
        res.send(result.createErrorResult(error))
    }
})

module.exports = router