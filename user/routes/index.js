// import { Router } from 'express'
// import userAuthRoutes from '../routes/auth/userAuth.routes.js'
// import userProfileRoutes from '../routes/auth/userProfile.routes.js'
// import userEventRoutes from '../routes/event/event.routes.js' 
// import registrationRoutes from '../routes/registration/registration.routes.js'
// // import paymentRoutes from '../routes/payment/payment.routes.js' // add payment routes
// const router = Router()

// router.use('/auth', userAuthRoutes)
// router.use('/profile', userProfileRoutes) 
// router.use('/events',userEventRoutes) 
// router.use('/registrations', registrationRoutes);
// // router.use('/payment', paymentRoutes); // add payment routes
// export default router

import express from "express";

import eventRoutes        from "./event/event.routes.js";
import myEventsRoutes     from "./event/myevent.routes.js";
import registrationRoutes from "./registration/registration.routes.js";
import paymentRoutes      from "./payment/payment.routes.js";
import ticketRoutes       from "./ticket/ticket.routes.js";

import meetingRoutes      from "./meeting/meeting.routes.js";
import userAuthRoutes     from "./auth/userAuth.routes.js";
import communityRoutes     from "./community/community.routes.js";
import { notificationRoutes } from "./notification/notification.routes.js";
import  messageRoutes  from "./message/message.routes.js";
import profileRoutes      from "./profile/profile.routes.js";
import supportRoutes      from "./support/support.routes.js";
import communityCallRoutes from "./call/communityCall.routes.js";
import directCallRoutes   from "./call/directCall.routes.js";
import reviewRoutes       from "./review/review.routes.js";

const router = express.Router();

router.use('/auth', userAuthRoutes)
router.use('/community', communityRoutes)


// ── Public event discovery ─────────────────────────────────────
// /api/user/events/banner
// /api/user/events/categories
// /api/user/events
// /api/user/events/filter
// /api/user/events/online
// /api/user/events/tickets
// /api/user/events/:id
router.use("/events", eventRoutes);

// ── My Events screens (Online + Tickets tabs) ──────────────────
// /api/user/my-events/online?tab=all|upcoming|complete|save
// /api/user/my-events/tickets?tab=all|upcoming|complete|save
// /api/user/my-events/save/:eventId   ← bookmark toggle
router.use("/my-events", myEventsRoutes);

// ── Registration ───────────────────────────────────────────────
// /api/user/registrations
// /api/user/registrations/status/:eventId
// /api/user/registrations/:eventId          POST
// /api/user/registrations/:registrationId   DELETE
// /api/user/registrations/:registrationId/refund
// /api/user/registrations/:registrationId/invoice
router.use("/registrations", registrationRoutes);

// ── Payment ────────────────────────────────────────────────────
// /api/user/payments/webhook
// /api/user/payments/screen-info/:eventId
// /api/user/payments/info/:registrationId
// /api/user/payments/apply-coupon
// /api/user/payments/create-order
// /api/user/payments/verify
// /api/user/payments/:registrationId
router.use("/payments", paymentRoutes);

// ── Ticket Detail ──────────────────────────────────────────────
// /api/user/tickets
// /api/user/tickets/:registrationId
router.use("/tickets", ticketRoutes);

// ── Invoices ───────────────────────────────────────────────────
// /api/user/invoices
// /api/user/invoices/:invoiceId
// router.use("/invoices", invoiceRoutes);

// ── Meeting ────────────────────────────────────────────────────
// /api/user/meetings/:eventId
// /api/user/meetings/:eventId/join
// /api/user/meetings/:eventId/leave
router.use("/meetings", meetingRoutes);

router.use('/notifications', notificationRoutes)
router.use('/messages', messageRoutes)
router.use('/profile', profileRoutes) 
router.use('/support', supportRoutes)
router.use('/community-calls', communityCallRoutes)
router.use('/direct-calls', directCallRoutes)  
router.use('/reviews', reviewRoutes) // lazy load review routes


export default router;