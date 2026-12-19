// import express from 'express';

// import { requestRefund } from '../../controllers/attendees.controller.js';
// import { joinMeeting, getMeeting, leaveMeeting } from '../../controllers/meeting.controller.js';
// import { getInvoice, getInvoiceByRegistration, getMyInvoices } from '../../controllers/invoice.controller.js';
// import { verifyToken } from '../../middlewares/auth.middleware.js';

// const router = express.Router();

// // Apply auth middleware to all routes
// router.use(verifyToken);

// // ── Refund request (user side) ─────────────────────────────────
// // POST /api/user/registrations/:registrationId/refund
// router.post('/registrations/:registrationId/refund', requestRefund);

// // ── Meeting (user joins/leaves) ────────────────────────────────
// // GET /api/user/events/:eventId/meeting
// router.get('/events/:eventId/meeting', getMeeting);

// // POST /api/user/events/:eventId/meeting/join
// router.post('/events/:eventId/meeting/join', joinMeeting);

// // POST /api/user/events/:eventId/meeting/leave
// router.post('/events/:eventId/meeting/leave', leaveMeeting);

// // ── Invoices (user views their invoices) ───────────────────────
// // GET /api/user/invoices
// router.get('/invoices', getMyInvoices);

// // GET /api/user/invoices/:invoiceId
// router.get('/invoices/:invoiceId', getInvoice);

// // GET /api/user/registrations/:registrationId/invoice
// router.get('/registrations/:registrationId/invoice', getInvoiceByRegistration);

// export default router;

import express from "express";

import {
  getMyOnlineEvents,
  getMyRegisteredEvents,
  getMyTickets,
  toggleSaveEvent,
  getTicketDetails
} from "../../controllers/myevents.controller.js";

import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyToken);

router.get("/registered", getMyRegisteredEvents)

// Online tab — All | Upcoming | Complete | Save sub-tabs
// GET /api/user/my-events/online?tab=all|upcoming|complete|save&page=1&limit=10
router.get("/online",  getMyOnlineEvents);

// Tickets tab — All | Upcoming | Complete | Save sub-tabs
// GET /api/user/my-events/tickets?tab=all|upcoming|complete|save&page=1&limit=10
router.get("/tickets", getMyTickets);

router.get('/tickets/:registrationId', getTicketDetails)

// Bookmark icon toggle (filled/unfilled)
// POST /api/user/my-events/save/:eventId
router.post("/save/:eventId", toggleSaveEvent);

export default router;