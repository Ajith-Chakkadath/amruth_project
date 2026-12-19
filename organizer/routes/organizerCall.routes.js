// import express from 'express'
// import {
//   initiateCommunityCall,
//   initiateDirectCall,
//   // acceptCall,
//   declineCall,
//   endCall,
//   getActiveCommunityCall,
//   rejoinCall,
//   getCallHistory,
//   getUserActiveCall,
// } from '../../organizer/controllers/organizerCall.controller.js'

// // Middlewares
// import {
//   verifyOrganizerToken,
// } from '../../organizer/middlewares/auth.middleware.js'

// import {
//   verifyToken as verifyUserToken,
// } from '../../user/middlewares/auth.middleware.js'

// const router = express.Router()

// // ─────────────────────────────────────────────
// // 1. INITIATE COMMUNITY CALL
// // POST /api/organizer/calls/community/:communityId
// // ─────────────────────────────────────────────
// router.post(
//   '/community/:communityId',
//   verifyOrganizerToken,
//   initiateCommunityCall
// )

// // ─────────────────────────────────────────────
// // 2. GET ACTIVE COMMUNITY CALL
// // GET /api/organizer/calls/community/:communityId/active
// // ─────────────────────────────────────────────
// router.get(
//   '/community/:communityId/active',
//   verifyOrganizerToken,
//   getActiveCommunityCall
// )

// // ─────────────────────────────────────────────
// // 3. INITIATE DIRECT CALL (to user)
// // POST /api/organizer/calls/direct/:userId
// // ─────────────────────────────────────────────
// router.post(
//   '/direct/:userId',
//   verifyOrganizerToken,
//   initiateDirectCall
// )

// // ─────────────────────────────────────────────
// // 4. USER ACCEPT CALL
// // POST /api/organizer/calls/:callId/accept
// // ─────────────────────────────────────────────
// router.post(
//   '/:callId/accept',
//   verifyUserToken,
//   acceptCall
// )

// // ─────────────────────────────────────────────
// // 5. USER DECLINE CALL
// // POST /api/organizer/calls/:callId/decline
// // ─────────────────────────────────────────────
// router.post(
//   '/:callId/decline',
//   verifyUserToken,
//   declineCall
// )

// // ─────────────────────────────────────────────
// // 6. END CALL (Organizer)
// // POST /api/organizer/calls/:callId/end
// // ─────────────────────────────────────────────
// router.post(
//   '/:callId/end',
//   verifyOrganizerToken,
//   endCall
// )

// // ─────────────────────────────────────────────
// // 7. REJOIN CALL (Organizer)
// // POST /api/organizer/calls/:callId/rejoin
// // ─────────────────────────────────────────────
// router.post(
//   '/:callId/rejoin',
//   verifyOrganizerToken,
//   rejoinCall
// )

// // ─────────────────────────────────────────────
// // 8. GET CALL HISTORY
// // GET /api/organizer/calls/history?page=1&limit=20&type=video|audio|all
// // ─────────────────────────────────────────────
// router.get(
//   '/history',
//   verifyOrganizerToken,
//   getCallHistory
// )

// // ─────────────────────────────────────────────
// // 9. USER: GET ACTIVE DIRECT CALL
// // GET /api/organizer/calls/user/active
// // ─────────────────────────────────────────────
// router.get(
//   '/user/active',
//   verifyUserToken,
//   getUserActiveCall
// )

// export default router


import express from 'express'
import {
  initiateCall,
  acceptCall,
  declineCall,
  endCall,
  getActiveCall,
  getCallHistory,
  rejoinCall,
} from '../../user/controllers/communityCall.controller.js'

import { verifyOrganizerToken } from '../../organizer/middlewares/auth.middleware.js'

const router = express.Router()

// 🔐 Protect all routes (ORGANIZER only)
router.use(verifyOrganizerToken)

/**
 * 📞 Initiate call (audio/video)
 * body: { type: 'audio' | 'video' }
 */
router.post('/:communityId/calls', initiateCall)

/**
 * ✅ Accept call
 */
router.post('/:communityId/calls/:callId/accept', acceptCall)

/**
 * ❌ Decline call
 */
router.post('/:communityId/calls/:callId/decline', declineCall)

/**
 * 🛑 End call
 */
router.post('/:communityId/calls/:callId/end', endCall)

/**
 * 🔍 Get active call
 */
router.get('/:communityId/calls/active', getActiveCall)

/**
 * 🔁 Rejoin call
 */
router.post('/:communityId/calls/:callId/rejoin', rejoinCall)

/**
 * 📜 Call history
 */
router.get('/:communityId/calls/history', getCallHistory)

export default router