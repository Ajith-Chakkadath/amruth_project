import express from 'express'

import organizerAuthRoutes from './auth.routes.js'

import eventRoutes from './event.routes.js'
import organizerCommunityRoutes from './organizerCommunity.routes.js'
import paymentHistoryRouter  from './paymentHistory.routes.js'
import  supportRouter  from './support.routes.js'
import  profileRouter  from './organizerProfile.routes.js'
import organizerMessageRoutes from './organizerMessage.routes.js'
import notificationRoutes from './notification.routes.js'
import organizerCallRoutes from './organizerCall.routes.js'
import directCallRoutes from './directCall.routes.js'
import reviewRoutes from './review.routes.js'

const router = express.Router()

// 🔐 Auth Routes
router.use('/auth', organizerAuthRoutes)



// 🎟️ Event Routes
router.use('/events', eventRoutes)
router.use('/community', organizerCommunityRoutes)
router.use('/payment-history', paymentHistoryRouter)
router.use('/support', supportRouter)
router.use('/profile', profileRouter)
router.use('/messages', organizerMessageRoutes)
router.use('/community-calls', organizerCallRoutes)
router.use('/direct-calls', directCallRoutes)
router.use('/reviews', reviewRoutes)
router.use('/notification', notificationRoutes)


export default router
