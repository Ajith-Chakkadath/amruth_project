import express from "express";

import {
  getMyTicketsList,
  getTicketDetail,
} from "../../controllers/ticket.controller.js";

import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyToken);

// All my tickets list (for Tickets tab)
// GET /api/user/tickets
router.get("/", getMyTicketsList);

// Ticket detail — QR code, event info, payment details, refund button
// GET /api/user/tickets/:registrationId
router.get("/:registrationId", getTicketDetail);

export default router;