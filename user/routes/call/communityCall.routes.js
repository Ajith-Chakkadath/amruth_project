// import express from 'express'
// import {
//   initiateCall,
//   acceptCall,
//   declineCall,
//   endCall,
//   getActiveCall,
//   rejoinCall,
//   getCallHistory,
// } from '../../controllers/communityCall.controller.js'
// import { verifyToken } from '../../middlewares/auth.middleware.js'

// const router = express.Router({ mergeParams: true })
// // mergeParams: true → gets communityId from parent router

// router.use(verifyToken)

// // ─────────────────────────────────────────────────────────────
// // Check for active call (open community screen)
// // GET /api/user/community/:communityId/calls/active
// // ─────────────────────────────────────────────────────────────
// router.get('/active', getActiveCall)

// // ─────────────────────────────────────────────────────────────
// // Call history
// // GET /api/user/community/:communityId/calls/history
// // ─────────────────────────────────────────────────────────────
// router.get('/history', getCallHistory)

// // ─────────────────────────────────────────────────────────────
// // Initiate call (tap 📹 or 📞 icon)
// // POST /api/user/community/:communityId/calls
// // Body: { callType: "video" | "audio" }
// // ─────────────────────────────────────────────────────────────
// router.post('/', initiateCall)

// // ─────────────────────────────────────────────────────────────
// // Accept incoming call
// // POST /api/user/community/:communityId/calls/:callId/accept
// // ─────────────────────────────────────────────────────────────
// router.post('/:callId/accept', acceptCall)

// // ─────────────────────────────────────────────────────────────
// // Decline incoming call
// // POST /api/user/community/:communityId/calls/:callId/decline
// // ─────────────────────────────────────────────────────────────
// router.post('/:callId/decline', declineCall)

// // ─────────────────────────────────────────────────────────────
// // End call (any participant)
// // POST /api/user/community/:communityId/calls/:callId/end
// // ─────────────────────────────────────────────────────────────
// router.post('/:callId/end', endCall)

// // ─────────────────────────────────────────────────────────────
// // Rejoin call
// // POST /api/user/community/:communityId/calls/:callId/rejoin
// // ─────────────────────────────────────────────────────────────
// router.post('/:callId/rejoin', rejoinCall)

// export default router

// routes/user/communityCall.routes.js

import express from 'express'
import {
  initiateCall,
  acceptCall,
  declineCall,
  endCall,
  getActiveCall,
  getCallHistory,
  rejoinCall,
} from '../../controllers/communityCall.controller.js'

import { verifyToken } from '../../middlewares/auth.middleware.js'

const router = express.Router()

// 🔐 All routes protected for USER
router.use(verifyToken)

// 📞 initiate
router.post('/:communityId/calls', initiateCall)

// ✅ accept
router.post('/:communityId/calls/:callId/accept', acceptCall)

// ❌ decline
router.post('/:communityId/calls/:callId/decline', declineCall)

// 🛑 end
router.post('/:communityId/calls/:callId/end', endCall)

// 🔍 active call
router.get('/:communityId/calls/active', getActiveCall)

// 🔁 rejoin
router.post('/:communityId/calls/:callId/rejoin', rejoinCall)

// 📜 history
router.get('/:communityId/calls/history', getCallHistory)

export default router