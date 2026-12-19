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
} from '../controllers/directCall.controller.js'

import { verifyOrganizerToken } from '../../organizer/middlewares/auth.middleware.js'

// Apply middleware once (cleaner)
router.use(verifyOrganizerToken)

// ─────────────────────────────────────────────
// DIRECT CALL ROUTES (Organizer)
// ─────────────────────────────────────────────

// ✅ Start call (FIXED)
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