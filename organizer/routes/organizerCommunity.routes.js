import express from 'express'
import {
  searchUsersBeforeCreate,     // ← NEW: search before community exists
  getMyCommunities,
  createCommunity,
  getCommunityDetail,
  updateCommunity,
  deleteCommunity,
  getMembersToAdd,
  addMembers,
  removeMember,
  getMessages,
  sendMessage,
  sendImageMessage,
  sendAudioMessage,
  deleteMessage,
  getCommunityStats,
  getCommunityMembers,
} from '../controllers/organizerCommunity.controller.js'
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'
import {
  uploadCommunityAvatar,
  uploadCommunityImage,
  uploadCommunityAudio,
} from '../../user/middlewares/communityUpload.middleware.js'


const router = express.Router()
router.use(verifyOrganizerToken)

// ─────────────────────────────────────────────────────────────
// STEP 1 of 2 — BEFORE community is created:
// Search ALL users to select as members
// Called when organizer taps "Add Member" on Create Community screen
// NO communityId needed
//
// GET /api/organizer/community/members/search
// ?search=jenny&page=1&limit=20&excludeIds=id1,id2
// ─────────────────────────────────────────────────────────────
router.get('/members/search', searchUsersBeforeCreate)

// ─────────────────────────────────────────────────────────────
// Community list
// GET /api/organizer/community?search=&page=1&limit=10
// ─────────────────────────────────────────────────────────────
router.get('/', getMyCommunities)

// ─────────────────────────────────────────────────────────────
// STEP 2 of 2 — CREATE community WITH selected memberIds
// Publish button sends title + all selected memberIds together
// POST /api/organizer/community
// Form-data: title*, subtitle?, memberIds (JSON array)?, avatar?
// ─────────────────────────────────────────────────────────────
router.post('/', uploadCommunityAvatar, createCommunity)

// Community detail
// GET /api/organizer/community/:communityId
router.get('/:communityId', getCommunityDetail)

// Update community
// PUT /api/organizer/community/:communityId
router.put('/:communityId', uploadCommunityAvatar, updateCommunity)

// Delete community
// DELETE /api/organizer/community/:communityId
router.delete('/:communityId', deleteCommunity)

// Stats
// GET /api/organizer/community/:communityId/stats
router.get('/:communityId/stats', getCommunityStats)

// ─────────────────────────────────────────────────────────────
// AFTER community exists: Search users to add
// Shows ALL users, excludes existing members automatically
// GET /api/organizer/community/:communityId/add-members
// ?search=&page=1&limit=20
// ─────────────────────────────────────────────────────────────
router.get('/:communityId/add-members', getMembersToAdd)

// Add members to existing community
// POST /api/organizer/community/:communityId/members
// Body: { memberIds: ["id1","id2"] } OR { addAllAttendees: true, eventId }
router.post('/:communityId/members', addMembers)

// Remove member
// DELETE /api/organizer/community/:communityId/members/:memberId
router.delete('/:communityId/members/:memberId', removeMember)

// Messages
// GET  /api/organizer/community/:communityId/messages?page=1&limit=30
router.get('/:communityId/messages', getMessages)

// Send text
// POST /api/organizer/community/:communityId/messages
router.post('/:communityId/messages', sendMessage)

// Send image
// POST /api/organizer/community/:communityId/messages/image
router.post('/:communityId/messages/image', uploadCommunityImage, sendImageMessage)

// Send audio
// POST /api/organizer/community/:communityId/messages/audio
router.post('/:communityId/messages/audio', uploadCommunityAudio, sendAudioMessage)

// Delete message
// DELETE /api/organizer/community/:communityId/messages/:messageId
router.delete('/:communityId/messages/:messageId', deleteMessage)

router.get('/:communityId/active', getCommunityMembers) // Reuse detail endpoint to check if community is active



export default router