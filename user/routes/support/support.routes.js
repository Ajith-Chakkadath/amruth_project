import express from 'express'
import {
  getSupportOptions,
  sendEmailSupport,
  startOrGetChat,
  getChatMessages,
  sendMessage,
  getPrivacyPolicy,
} from '../../controllers/support.controller.js'
import { verifyToken } from '../../middlewares/auth.middleware.js'

const router = express.Router()

// Privacy Policy — no auth needed
// GET /api/user/support/privacy-policy
router.get('/privacy-policy', getPrivacyPolicy)

router.use(verifyToken)

// Support screen options
// GET /api/user/support
router.get('/', getSupportOptions)

// Email Support
// POST /api/user/support/email
router.post('/email', sendEmailSupport)

// Live Chat — start or get existing + load recent messages
// POST /api/user/support/chat/start
router.post('/chat/start', startOrGetChat)

// Get messages (paginated — for loading older messages)
// GET /api/user/support/chat/:chatId/messages?page=1&limit=30
router.get('/chat/:chatId/messages', getChatMessages)

// Send message via REST (fallback if Socket.IO disconnects)
// POST /api/user/support/chat/:chatId/message
router.post('/chat/:chatId/message', sendMessage)

export default router