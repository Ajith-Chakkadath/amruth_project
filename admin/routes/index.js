import express from 'express'

import authRoutes        from './auth.routes.js'
import dashboardRoutes   from './dashBoard.routes.js'
import userRoutes        from './user.routes.js'
import organizerRoutes   from './organizer.routes.js'
import eventRoutes       from './event.routes.js'
import analyticsRoutes   from './analytics.routes.js'
import supportRoutes     from './support.routes.js'
import paymentRoutes     from './payment.routes.js'

const router = express.Router()

router.use('/auth',        authRoutes)
router.use('/dashboard',   dashboardRoutes)
router.use('/users',       userRoutes)
router.use('/organizers',  organizerRoutes)
router.use('/events',      eventRoutes)
router.use('/analytics',   analyticsRoutes)
router.use('/support',     supportRoutes)
router.use('/payments',    paymentRoutes)

export default router