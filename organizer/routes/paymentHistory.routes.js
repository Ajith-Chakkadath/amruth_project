import express from 'express'
import {
  getPaymentHistory,
  getEventPaymentHistory,
  getPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  deletePaymentMethod,
} from '../controllers/organizerPaymentHistory.controller.js'

import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.use(verifyOrganizerToken)

// GET payment history
router.get('/', getPaymentHistory)

router.get('/methods', getPaymentMethods)


// GET event payment history
router.get('/:eventId', getEventPaymentHistory)

// PAYMENT METHODS
router.post('/methods', addPaymentMethod)
router.put('/methods/:methodId', updatePaymentMethod)
router.delete('/methods/:methodId', deletePaymentMethod)

export default router