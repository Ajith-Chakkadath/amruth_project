import express from 'express';

import {
  createEventBasicInfo,
  updateDateLocation,
  updateTickets,
  updateSettings,
  updateRules,
  publishEvent,
  saveDraft,
  getHomeScreen,
  getEventById,
  getMyEvents,
  deleteEvent,
  cancelEvent
} from '../controllers/event.controller.js';

import {
  getAttendees,
  checkInAttendee,
  approveRefund,
  rejectRefund
} from '../controllers/attendees.controller.js';

import {
  startMeeting,
  endMeeting,
  getMeeting
} from '../../user/controllers/meeting.controller.js';

import {
  getTicketOverview,
  getEventOverview,
  getAttendeesStats
} from '../controllers/eventOverview.controller.js';

import { verifyOrganizerToken } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();

/* ═══════════════════════════════════════
   ✅ PUBLIC ROUTES
═══════════════════════════════════════ */
router.get('/home', verifyOrganizerToken, getHomeScreen);


/* ═══════════════════════════════════════
   ✅ ORGANIZER PROTECTED ROUTES
═══════════════════════════════════════ */

// Create & My Events
router.post('/create', verifyOrganizerToken, upload.single('coverImage'), createEventBasicInfo);
router.get('/organizer/my-events', verifyOrganizerToken, getMyEvents);


/* ═══════════════════════════════════════
   ✅ OVERVIEW & ATTENDEES (IMPORTANT: BEFORE :id)
═══════════════════════════════════════ */

// Ticket Overview
router.get('/:eventId/ticket-overview', verifyOrganizerToken, getTicketOverview);

// Event Overview
router.get('/:eventId/overview', verifyOrganizerToken, getEventOverview);

// Attendees Stats
router.get('/:eventId/attendees-stats', verifyOrganizerToken, getAttendeesStats);

// Attendees List
router.get('/:eventId/attendees', verifyOrganizerToken, getAttendees);

// Check In
router.post('/:eventId/attendees/:registrationId/checkin', verifyOrganizerToken, checkInAttendee);

// Refund Approve
router.post('/:eventId/attendees/:registrationId/refund/approve', verifyOrganizerToken, approveRefund);

// Refund Reject
router.post('/:eventId/attendees/:registrationId/refund/reject', verifyOrganizerToken, rejectRefund);

// Meeting
router.post('/:eventId/meeting/start', verifyOrganizerToken, startMeeting);
router.get('/:eventId/meeting', verifyOrganizerToken, getMeeting);
router.post('/:eventId/meeting/end', verifyOrganizerToken, endMeeting);


/* ═══════════════════════════════════════
   ✅ GENERIC EVENT ROUTES (KEEP LAST)
═══════════════════════════════════════ */

// Get single event
router.get('/:id', getEventById);

// Update flows
router.put('/:id/date-location', verifyOrganizerToken, updateDateLocation);
router.put('/:id/tickets', verifyOrganizerToken, updateTickets);
router.put('/:id/settings', verifyOrganizerToken, updateSettings);
router.put('/:id/rules', verifyOrganizerToken, updateRules);

// Publish / Draft
router.put('/:id/publish', verifyOrganizerToken, publishEvent);
router.put('/:id/draft', verifyOrganizerToken, saveDraft);

// Cancel & Delete
router.put('/:id/cancel', verifyOrganizerToken, cancelEvent);
router.delete('/:id', verifyOrganizerToken, deleteEvent);


export default router;
