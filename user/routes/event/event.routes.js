// const express = require("express");
// const router  = express.Router();

// const {
//   getAllEvents,
//   getOnlineEvents,
//   getTicketEvents,
//   getEventById,
//   getBannerEvent,
// } = require("../../controllers/event.controller.js");

// const verifyToken = require("../../middlewares/auth.middleware.js").default;

// router.get("/banner", getBannerEvent);


// router.get("/online", getOnlineEvents);

// router.get("/ticket", getTicketEvents);

// router.get("/", getAllEvents);

// // ── Protected routes (user must be logged in) ─────────────────

// /**
//  * GET /api/user/events/:id
//  * Returns full detail of a single event by its MongoDB _id.
//  * Auth required — to track which user viewed/registered.
//  *
//  * Used by:
//  *   - Event detail screen (after tapping any event card)
//  */
// router.get("/:id", verifyToken, getEventById);

// module.exports = router;


// import express from "express";
// import {
//   getBannerEvent,
//   getAllEvents,
//   getFilteredEvents,
//   getOnlineEvents,
//   getTicketEvents,
//   getEventById,
//   getCategories,
// } from "../../controllers/event.controller.js";

// const router = express.Router();

// // ─── Public routes (no auth needed) ───────────────────────────

// // Home screen hero card
// router.get("/banner", getBannerEvent);

// // Category chips (Discover screen)
// router.get("/categories", getCategories);

// // Discover screen — search + category filter
// router.get("/", getAllEvents);

// // Filter modal — timeOfDay + platform + date chip
// router.get("/filter", getFilteredEvents);

// // Online events list + See All
// router.get("/online", getOnlineEvents);

// // Physical/ticket events list + See All
// router.get("/tickets", getTicketEvents);

// // Event detail — must be last (catches :id)
// router.get("/:id", getEventById);

// export default router;

import express from "express";
import {
  getBannerEvent,
  getAllEvents,
  getFilteredEvents,
  getOnlineEvents,
  getTicketEvents,
  getEventById,
  getCategories,
} from "../../controllers/event.controller.js";
import { optionalAuth } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// ─── Public routes ────────────────────────────────────────────
// userEvent.routes.js — your real routes
router.get("/banner",     getBannerEvent);
router.get("/categories", getCategories);
router.get("/",           getAllEvents);
router.get("/filter",     getFilteredEvents);
router.get("/online", optionalAuth, getOnlineEvents);
router.get("/tickets",    getTicketEvents);

// only this one needs optionalAuth
router.get("/:id", optionalAuth, getEventById);

export default router;