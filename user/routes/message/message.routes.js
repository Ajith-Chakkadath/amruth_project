import express from "express";
import {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage,
  sendImageMessage,
  sendAudioMessage,
  deleteMessage,
  editMessage
} from "../../controllers/message.controller.js";
import { verifyToken } from "../../middlewares/auth.middleware.js";
import {
  uploadMessageImage,
  uploadMessageAudio,
} from "../../middlewares/messageUpload.middleware.js";

const router = express.Router();

router.use(verifyToken);

// ─────────────────────────────────────────────────────────────
// Message screen — conversation list + totalUnread for badge
// GET /api/user/messages?page=1&limit=20&search=keyword
// ─────────────────────────────────────────────────────────────
router.get("/", getConversations);

// ─────────────────────────────────────────────────────────────
// Open or create 1-on-1 chat (Message button on user profile / attendees)
// POST /api/user/messages/conversation/:userId
// ─────────────────────────────────────────────────────────────
router.post("/conversation/:userId", getOrCreateConversation);

// ─────────────────────────────────────────────────────────────
// Chat screen — load messages (paginated)
// GET /api/user/messages/:conversationId?page=1&limit=30
// ─────────────────────────────────────────────────────────────
router.get("/:conversationId", getMessages);

// ─────────────────────────────────────────────────────────────
// Send text message (REST fallback — real-time via Socket.IO)
// POST /api/user/messages/:conversationId
// Body JSON: { text }
// ─────────────────────────────────────────────────────────────
router.post("/:conversationId", sendMessage);

// ─────────────────────────────────────────────────────────────
// Send image message
// POST /api/user/messages/:conversationId/image
// Form-data: image (file, max 10MB) + caption? (text)
// ─────────────────────────────────────────────────────────────
router.post("/:conversationId/image", uploadMessageImage, sendImageMessage);

// ─────────────────────────────────────────────────────────────
// Send audio message
// POST /api/user/messages/:conversationId/audio
// Form-data: audio (file, max 25MB) + duration? (seconds)
// ─────────────────────────────────────────────────────────────
router.post("/:conversationId/audio", uploadMessageAudio, sendAudioMessage);

// ─────────────────────────────────────────────────────────────
// Delete message (sender only)
// DELETE /api/user/messages/:conversationId/:messageId
// ─────────────────────────────────────────────────────────────
router.delete("/:conversationId/:messageId", deleteMessage);

router.patch("/:conversationId/:messageId", editMessage);

export default router;
