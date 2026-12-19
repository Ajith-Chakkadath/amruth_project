import express from 'express'
import {
  getSuggestedConnections,
  getConnectionRequests,
  getMyConnections,
  getAttendeeList,
  getUserProfile,
  sendConnectionRequest,
  acceptConnectionRequest,
  declineConnectionRequest,
  withdrawConnectionRequest,
  removeConnection,
  toggleFollow,
} from '../../controllers/network.controller.js'
import { verifyToken } from '../../middlewares/auth.middleware.js'

const router = express.Router()

router.use(verifyToken)

// ── Networks screen ────────────────────────────────────────────

// Suggested tab — list with Connect button
// GET /api/user/network/suggested?page=1&limit=10
router.get('/suggested', getSuggestedConnections)

// Requests tab — list with Accept/Decline buttons
// GET /api/user/network/requests?page=1&limit=10
router.get('/requests', getConnectionRequests)

// My Connections list
// GET /api/user/network/connections?page=1&limit=10&search=keyword
router.get('/connections', getMyConnections)

// ── Attendee list for an event ─────────────────────────────────
// GET /api/user/network/attendees/:eventId?page=1&limit=20
router.get('/attendees/:eventId', getAttendeeList)

// ── User profile (another user) ────────────────────────────────
// GET /api/user/network/profile/:userId
router.get('/profile/:userId', getUserProfile)

// ── Connection actions ─────────────────────────────────────────

// Connect button (Suggested tab)
// POST /api/user/network/connect/:userId
router.post('/connect/:userId', sendConnectionRequest)

// Withdraw pending request (sender cancels)
// DELETE /api/user/network/connect/:connectionId
router.delete('/connect/:connectionId', withdrawConnectionRequest)

// Accept button (Requests tab)
// PUT /api/user/network/requests/:connectionId/accept
router.put('/requests/:connectionId/accept', acceptConnectionRequest)

// Decline button (Requests tab)
// PUT /api/user/network/requests/:connectionId/decline
router.put('/requests/:connectionId/decline', declineConnectionRequest)

// Remove an accepted connection
// DELETE /api/user/network/connections/:connectionId
router.delete('/connections/:connectionId', removeConnection)

// ── Follow / Unfollow ──────────────────────────────────────────

// "Followed" / "Follow" button on user profile
// POST /api/user/network/follow/:userId
router.post('/follow/:userId', toggleFollow)

export default router