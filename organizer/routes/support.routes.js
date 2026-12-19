import express from 'express'
import {
  getSupportOptions,
  sendEmailSupport,
  startLiveChat,
  getChatMessages,
  sendChatMessage,
} from '../controllers/organizerSupport.controller.js'

import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.use(verifyOrganizerToken)

// GET support options
router.get('/', getSupportOptions)

// EMAIL SUPPORT
router.post('/email', sendEmailSupport)

// LIVE CHAT
router.post('/chat/start', startLiveChat)
router.get('/chat/:chatId', getChatMessages)
router.post('/chat/:chatId/message', sendChatMessage)

export default router