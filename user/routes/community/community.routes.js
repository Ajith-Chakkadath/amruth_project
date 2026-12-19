// import express from 'express'
// import {
//   getMyCommunities,
//   createCommunity,
//   getCommunityDetail,
//   getMembersToAdd,
//   addMembers,
//   removeMember,
//   getMessages,
//   sendMessage,
//   sendImageMessage,
//   sendAudioMessage,
//   deleteMessage,
//   leaveCommunity,
//   deleteCommunity,
// } from '../../controllers/community.controller.js'
// import { verifyToken } from '../../middlewares/auth.middleware.js'
// import {
//   uploadCommunityAvatar,
//   uploadCommunityImage,
//   uploadCommunityAudio,
// } from '../../middlewares/communityUpload.middleware.js'

// const router = express.Router()

// router.use(verifyToken)

// // ── Community list ─────────────────────────────────────────────
// // GET /api/user/community
// router.get('/', getMyCommunities)

// // ── Create Community ───────────────────────────────────────────
// // POST /api/user/community
// // Form-data: title, subtitle?, memberIds (JSON), avatar? (image)
// router.post('/', uploadCommunityAvatar, createCommunity)

// // ── Community detail ───────────────────────────────────────────
// // GET /api/user/community/:communityId
// router.get('/:communityId', getCommunityDetail)

// // ── Delete community (creator only) ───────────────────────────
// // DELETE /api/user/community/:communityId
// router.delete('/:communityId', deleteCommunity)

// // ── Leave community ────────────────────────────────────────────
// // DELETE /api/user/community/:communityId/leave
// router.delete('/:communityId/leave', leaveCommunity)

// // ── Add Member screen ──────────────────────────────────────────
// // GET /api/user/community/:communityId/add-members?search=&page=&limit=
// router.get('/:communityId/add-members', getMembersToAdd)

// // ── Add members ────────────────────────────────────────────────
// // POST /api/user/community/:communityId/members
// // Body JSON: { memberIds: ["id1","id2"] }
// router.post('/:communityId/members', addMembers)

// // ── Remove member ──────────────────────────────────────────────
// // DELETE /api/user/community/:communityId/members/:memberId/remove
// router.delete('/:communityId/members/:memberId/remove', removeMember)

// // ── Get messages ───────────────────────────────────────────────
// // GET /api/user/community/:communityId/messages?page=1&limit=30
// router.get('/:communityId/messages', getMessages)

// // ── Send text message ──────────────────────────────────────────
// // POST /api/user/community/:communityId/messages
// // Body JSON: { text }
// router.post('/:communityId/messages', sendMessage)

// // ── Send image message ─────────────────────────────────────────
// // POST /api/user/community/:communityId/messages/image
// // Form-data: image (file, max 10MB) + caption? (text)
// router.post('/:communityId/messages/image', uploadCommunityImage, sendImageMessage)

// // ── Send audio message ─────────────────────────────────────────
// // POST /api/user/community/:communityId/messages/audio
// // Form-data: audio (file, max 25MB) + duration? (seconds)
// router.post('/:communityId/messages/audio', uploadCommunityAudio, sendAudioMessage)

// // ── Delete message ─────────────────────────────────────────────
// // DELETE /api/user/community/:communityId/messages/:messageId
// router.delete('/:communityId/messages/:messageId', deleteMessage)

// export default router

import express from 'express'
import {
  searchMembersToAdd,
  searchMembersForExistingCommunity,
  createCommunity,
  getMyCommunities,
  getCommunityMessages,
  sendMessage,
  sendImageMessage,
  sendAudioMessage,
  deleteMessage,
  leaveCommunity,
  deleteCommunity,
  getCommunityMembers,
} from '../../controllers/community.controller.js'

import { verifyToken } from '../../middlewares/auth.middleware.js'
import {
  uploadCommunityAvatar,
  uploadCommunityImage,
  uploadCommunityAudio,
} from '../../middlewares/communityUpload.middleware.js'
import communityCallRoutes from '../../routes/call/communityCall.routes.js'


const router = express.Router()

// ═════════════════════════════════════════════════════════════
// COMMUNITY ROUTES
// Base: /api/user/community
// ═════════════════════════════════════════════════════════════

// 1. Search members before creating community
router.get('/members/search', verifyToken, searchMembersToAdd)

// 2. Search members for existing community
router.get('/:communityId/members/search', verifyToken, searchMembersForExistingCommunity)

// 3. Create community
router.post('/', verifyToken, uploadCommunityAvatar, createCommunity)

// 4. Add members to community
// router.post('/:communityId/members', verifyToken, addMembers)
router.get('/:communityId/members', verifyToken, getCommunityMembers)

// 5. Get my communities
router.get('/', verifyToken, getMyCommunities)

// 6. Get messages
router.get('/:communityId/messages', verifyToken, getCommunityMessages)

// 7. Send text message
router.post('/:communityId/messages/text', verifyToken, sendMessage)

// 8. Send image message
router.post('/:communityId/messages/image', verifyToken, uploadCommunityImage, sendImageMessage)

// 9. Send audio message
router.post('/:communityId/messages/audio', verifyToken, uploadCommunityAudio, sendAudioMessage)

// 10. Delete message
router.delete('/:communityId/messages/:messageId', verifyToken, deleteMessage)

// 11. Leave community
router.post('/:communityId/leave', verifyToken, leaveCommunity)

router.delete('/:communityId', verifyToken, deleteCommunity) // Same endpoint for leaving and deleting - backend will check if user is creator to decide action

// router.use('/:communityId/calls', communityCallRoutes)


export default router