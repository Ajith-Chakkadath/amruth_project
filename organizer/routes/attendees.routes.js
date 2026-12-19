import express from 'express';

import {
  getTicketOverview,
  getEventOverview,
  getAttendeesStats,
} from '../controllers/eventOverview.controller.js';
import {
  getAttendees,
  checkInAttendee,
  approveRefund,
  rejectRefund,
} from '../controllers/attendees.controller.js';
import {
  startMeeting,
  endMeeting,
  getMeeting,
} from '../../user/controllers/meeting.controller.js';
import { getInvoiceByRegistration as getInvoice } from '../../user/controllers/invoice.controller.js';
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(verifyOrganizerToken);

// ── Ticket Overview screen ─────────────────────────────────────
// Buyer 70/100, Revenue $2170, About Event, Recent Buyed Tickets
// GET /api/organizer/events/:eventId/ticket-overview
router.get('/:eventId/ticket-overview', getTicketOverview);

// ── Overview tab ───────────────────────────────────────────────
// Confirmed badge, Online badge, Attendees + Revenue, Recent Registrations
// GET /api/organizer/events/:eventId/overview
router.get('/:eventId/overview', getEventOverview);

// ── Attendees tab inside Overview ──────────────────────────────
// Registered | Checked In | Refund | No Show stats
// GET /api/organizer/events/:eventId/attendees-stats
router.get('/:eventId/attendees-stats', getAttendeesStats);

// ── Attendees Main screen ──────────────────────────────────────
// All | Refund | Check In tabs, search, attendee cards
// GET /api/organizer/events/:eventId/attendees?tab=all|refund|checkin&search=&page=&limit=
router.get('/:eventId/attendees', getAttendees);

// Check In button on attendee card
// POST /api/organizer/events/:eventId/attendees/:registrationId/checkin
router.post('/:eventId/attendees/:registrationId/checkin', checkInAttendee);

// Refund tab — Approve button
// POST /api/organizer/events/:eventId/attendees/:registrationId/refund/approve
router.post('/:eventId/attendees/:registrationId/refund/approve', approveRefund);

// Refund tab — Reject button
// POST /api/organizer/events/:eventId/attendees/:registrationId/refund/reject
router.post('/:eventId/attendees/:registrationId/refund/reject', rejectRefund);

// ── Meeting (organizer controls) ───────────────────────────────
// Meeting button on Overview screen
// POST /api/organizer/events/:eventId/meeting/start
router.post('/:eventId/meeting/start', startMeeting);

// GET /api/organizer/events/:eventId/meeting
router.get('/:eventId/meeting', getMeeting);

// POST /api/organizer/events/:eventId/meeting/end
router.post('/:eventId/meeting/end', endMeeting);

// ── Invoice (organizer can view) ───────────────────────────────
// View Invoice button on attendee card
// GET /api/organizer/invoices/:invoiceId
router.get('/invoices/:invoiceId', getInvoice);

export default router;
