import express from 'express'
const router = express.Router()

import {
  initiateDirectCall,
  acceptDirectCall,
  declineDirectCall,
  endDirectCall,
  cancelDirectCall,
  getDirectCallHistory,
  getMissedCallsCount
} from '../../../organizer/controllers/directCall.controller.js'

// middleware
import { verifyToken } from '../../middlewares/auth.middleware.js'

// Apply middleware once
router.use(verifyToken)

// ─────────────────────────────────────────────
// DIRECT CALL ROUTES (User)
// ─────────────────────────────────────────────

// ✅ Start call (from chat screen)
router.post('/:conversationId', initiateDirectCall)

// Accept
router.post('/:callId/accept', acceptDirectCall)

// Decline
router.post('/:callId/decline', declineDirectCall)

// End
router.post('/:callId/end', endDirectCall)

// Cancel
router.post('/:callId/cancel', cancelDirectCall)

// History
router.get('/history', getDirectCallHistory)

// Missed count
router.get('/missed-count', getMissedCallsCount)

export default router