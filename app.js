import http from 'http'
import { initSocket } from './config/socket.js'
import 'dotenv/config'
import express from 'express'
import cors    from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import './cron/eventReminder.js'

import connectDB from './config/db.js'

// ── Existing routes ────────────────────────────────────────────
import userRoutes      from './user/routes/index.js'
import organizerRoutes from './organizer/routes/index.js'


// ── Organizer event management (ticket overview, attendees, meeting)

import networkRoutes from './user/routes/network/network.routes.js'
import AdminRoutes from './admin/routes/index.js'
import swaggerUi from 'swagger-ui-express'
import organizerSwaggerSpec from './organizer/docs/organizer.swagger.js'


import cookieParser from 'cookie-parser'
import { isAllowedOrigin } from './utils/cors.js'



const app  = express()
const PORT = process.env.PORT || 8080
const isProduction = process.env.NODE_ENV === 'production'

app.use(helmet())

const authLimiter = rateLimit({
  
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
})

const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
})


// ── CORS ───────────────────────────────────────────────────────

// app.use(cors({
// //   origin: [
// //     process.env.USER_URL   || 'http://localhost:3000',
    
// //   ],
// //   credentials: true,
// // }))

app.use(cors({
  origin: (origin, callback) => callback(null, isAllowedOrigin(origin)),
  credentials: true,
}))

app.use('/api/user/auth', authLimiter)
app.use('/api/organizer/auth', authLimiter)
app.use('/api/admin/auth', authLimiter)
app.use('/api/user/payments', paymentLimiter)




// ── Razorpay Webhook — raw body MUST be before express.json() ──
// If express.json() runs first, signature verification will fail
app.use(
  '/api/user/payments/webhook',
  express.raw({ type: 'application/json' }),
  (req, res, next) => {
    try {
      req.rawBody = req.body
      req.body = JSON.parse(req.rawBody.toString('utf8'))
      next()
    } catch {
      res.status(400).json({ success: false, message: 'Invalid webhook payload' })
    }
  }
)

// ── Body parsers ───────────────────────────────────────────────
app.use(express.json())
app.use(cookieParser())

app.use(express.urlencoded({ extended: true }))
// app.use('/uploads', express.static('uploads'))



// ══════════════════════════════════════════════════════════════
// ROUTES
// ══════════════════════════════════════════════════════════════

// ── Existing ───────────────────────────────────────────────────
app.use('/api/user',       userRoutes)
app.use('/api/organizer',  organizerRoutes)
app.use('/api/admin',      AdminRoutes)
app.use('/api-docs/organizer', swaggerUi.serve, swaggerUi.setup(organizerSwaggerSpec))







app.use('/api/user/network', networkRoutes)




// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    message: isProduction ? 'Server error' : (err.message || 'Server error'),
  })
})

const server = http.createServer(app)

// ── Start ──────────────────────────────────────────────────────
connectDB().then(() => {
  initSocket(server);
  server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
  })
})

export default app
