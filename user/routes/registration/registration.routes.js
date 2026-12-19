// const express = require('express');
// const router  = express.Router();

// const {
//   submitRegistration,
//   getRegistrationStatus,
//   getMyRegistrations,
//   cancelRegistration,
// } = require('../../controllers/registration.controller');

// const { verifyToken } = require('../../middlewares/auth.middleware');

// router.use(verifyToken);

// // My registrations list — Events screen tabs
// // GET /api/user/registrations?tab=upcoming|past
// router.get('/', getMyRegistrations);

// // Check registration status for event detail screen
// // GET /api/user/registrations/status/:eventId
// router.get('/status/:eventId', getRegistrationStatus);

// // Submit registration form
// // POST /api/user/registrations/:eventId
// router.post('/:eventId', submitRegistration);

// // Cancel registration
// // DELETE /api/user/registrations/:registrationId
// router.delete('/:registrationId', cancelRegistration);

// module.exports = router;

import express from "express";

import {
  submitRegistration,
  getRegistrationStatus,
  getMyRegistrations,
  cancelRegistration,
} from "../../controllers/registration.controller.js";

import { requestRefund } from "../../controllers/attendees.controller.js";

import {getInvoiceByRegistration} from "../../controllers/invoice.controller.js";

import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyToken);

// My registrations list — Events screen tabs
// GET /api/user/registrations?tab=upcoming|past
router.get("/", getMyRegistrations);

// Check registration status for event detail screen
// GET /api/user/registrations/status/:eventId
router.get("/status/:eventId", getRegistrationStatus);

// Submit registration form (Name, Email, Phone, Place)
// POST /api/user/registrations/:eventId
router.post("/:eventId", submitRegistration);

// Cancel registration
// DELETE /api/user/registrations/:registrationId
router.delete("/:registrationId", cancelRegistration);

// Refund button on Ticket Detail screen
// POST /api/user/registrations/:registrationId/refund
router.post("/:registrationId/refund", requestRefund);

// View Invoice button on Ticket Detail screen
// GET /api/user/registrations/:registrationId/invoice
router.get("/:registrationId/invoice", getInvoiceByRegistration);

export default router;