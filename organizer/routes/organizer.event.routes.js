import express from 'express';

import {
  getTicketOverview,
  getEventOverview,
  getAttendeesStats
} from '../controllers/eventOverview.controller.js';

// ✅ FIXED PATH (from organizer → user)
import {
  getAttendees,
  checkInAttendee,
  approveRefund,
  rejectRefund
} from '../controllers/attendees.controller.js';

// ✅ FIXED PATH (if meeting & invoice are in user folder)
import {
  startMeeting,
  endMeeting,
  getMeeting
} from '../../user/controllers/meeting.controller.js';

// import { getInvoice } from '../../user/controllers/invoice.controller.js';

// ✅ middleware path
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(verifyOrganizerToken);

// ── Ticket Overview
router.get('/:eventId/ticket-overview', getTicketOverview);

// ── Overview
router.get('/:eventId/overview', getEventOverview);

// ── Attendees Stats
router.get('/:eventId/attendees-stats', getAttendeesStats);

// ── Attendees List
router.get('/:eventId/attendees', getAttendees);

// ── Check In
router.post('/:eventId/attendees/:registrationId/checkin', checkInAttendee);

// ── Refund Approve
router.post('/:eventId/attendees/:registrationId/refund/approve', approveRefund);

// ── Refund Reject
router.post('/:eventId/attendees/:registrationId/refund/reject', rejectRefund);

// ── Meeting
router.post('/:eventId/meeting/start', startMeeting);
router.get('/:eventId/meeting', getMeeting);
router.post('/:eventId/meeting/end', endMeeting);

// ── Invoice
// router.get('/invoices/:invoiceId', getInvoice);

export default router;