// third party module
const express = require('express')
const cors = require('cors')

// user defined modules
const userRouter = require('./routes/user')
const busRouter = require('./routes/bus')
const driverRouter = require('./routes/driver')
const bookingRouter = require('./routes/booking')
const hrRouter = require('./routes/hr')
const authorization = require('./utils/authorization')

// creating express application
const app = express()

// middlewares
app.use('/images', express.static('images'))
app.use(cors())
app.use(express.json())
app.use(authorization)

// routes
app.use('/user', userRouter)
app.use('/bus', busRouter)
app.use('/driver', driverRouter)
app.use('/booking', bookingRouter)
app.use('/hr', hrRouter)

// server started
app.listen(4000, 'localhost', () => {
    console.log('Server started on port 4000')
})