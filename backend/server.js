import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import createTables from './config/tables.js'
import customerRoutes from './routes/customers.js'
import stockRoutes from './routes/stock.js'
import distributionRoutes from './routes/distribution.js'
import paymentRoutes from './routes/payments.js'
import authRoutes from './routes/auth.js'

dotenv.config()

const app = express()

app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/stock', stockRoutes)
app.use('/api/distribution', distributionRoutes)
app.use('/api/payments', paymentRoutes)

createTables()


app.listen(process.env.PORT || 8000, () => {
  console.log('Server running on port 8000 🚀')
})