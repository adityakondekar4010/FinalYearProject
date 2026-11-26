// third party
const jwt = require('jsonwebtoken')

// user defined modules
const result = require('./result')
const config = require('./config')

function userAuthorization(req, res, next) {
    const path = req.path
    if (
        path == '/user/signin' ||
        path == '/user/signup' ||
        path == '/bus' ||
        path == '/bus/search' ||
        path == '/driver'
    ) {
        next()
    } else {
        const bearerToken = req.headers.authorization
        if (bearerToken) {
            const token = bearerToken.split(' ')[1]
            try {
                const payload = jwt.verify(token, config.SECRET)
                req.headers.uid = payload.uid
                next()
            } catch (error) {
                res.send(result.createErrorResult('Invalid Token'))
            }
        } else {
            res.send(result.createErrorResult('Missing Token'))
        }
    }
}

module.exports = userAuthorization