import express from 'express'
import {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage,
  sendImageMessage,
  sendAudioMessage,
  deleteMessage,
  deleteConversation,
  editMessage,
} from '../controllers/organizerMessage.controller.js'
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'
import {
  uploadMsgImage,
  uploadMsgAudio,
} from '../middlewares/organizerMessageUpload.middleware.js'

const router = express.Router()

router.use(verifyOrganizerToken)

// ─────────────────────────────────────────────────────────────
// Message screen — conversation list + totalUnread badge
// GET /api/organizer/messages?page=1&limit=20&search=keyword
// ─────────────────────────────────────────────────────────────
router.get('/', getConversations)

// ─────────────────────────────────────────────────────────────
// Open / create chat with a user (from attendees list)
// POST /api/organizer/messages/conversation/:userId
// ─────────────────────────────────────────────────────────────
router.post('/conversation/:userId', getOrCreateConversation)

// ─────────────────────────────────────────────────────────────
// Chat screen — load messages (paginated, page=1 latest)
// GET /api/organizer/messages/:conversationId?page=1&limit=30
// ─────────────────────────────────────────────────────────────
router.get('/:conversationId', getMessages)

// ─────────────────────────────────────────────────────────────
// Send text message (REST — real-time via Socket.IO preferred)
// POST /api/organizer/messages/:conversationId
// Body JSON: { text }
// ─────────────────────────────────────────────────────────────
router.post('/:conversationId', sendMessage)

// ─────────────────────────────────────────────────────────────
// Send image message
// POST /api/organizer/messages/:conversationId/image
// Form-data: image (file, max 10MB) + caption? (text)
// ─────────────────────────────────────────────────────────────
router.post('/:conversationId/image', uploadMsgImage, sendImageMessage)

// ─────────────────────────────────────────────────────────────
// Send audio message
// POST /api/organizer/messages/:conversationId/audio
// Form-data: audio (file, max 25MB) + duration? (seconds)
// ─────────────────────────────────────────────────────────────
router.post('/:conversationId/audio', uploadMsgAudio, sendAudioMessage)


router.patch('/:conversationId/:messageId', editMessage)

// ─────────────────────────────────────────────────────────────
// Delete own message
// DELETE /api/organizer/messages/:conversationId/:messageId
// ─────────────────────────────────────────────────────────────
router.delete('/:conversationId/:messageId', deleteMessage)


router.delete('/:conversationId', deleteConversation)



export default router