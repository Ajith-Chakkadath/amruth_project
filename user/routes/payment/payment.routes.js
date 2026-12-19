import express from "express";

// import {
//   getPaymentInfoScreen,
//   getPaymentInfo,
//   applyCoupon,
//   createRazorPayOrder,
//   verifyRazorPayPayment,
//   razorpayWebhook,
//   getPaymentDetails,
// } from "../../controllers/payment.controller.js";

// import { verifyToken } from "../../middleware/auth.middleware.js";

// const router = express.Router();

// // ── Webhook — NO auth, raw body handled in server.js ──────────
// // POST /api/user/payments/webhook
// router.post("/webhook", razorpayWebhook);

// // ── All routes below require auth ─────────────────────────────
// router.use(verifyToken);

// // Payment Information screen (quantity selector + tier radio)
// // GET /api/user/payments/screen-info/:eventId?ticketTier=VIP&quantity=1
// router.get("/screen-info/:eventId", getPaymentInfoScreen);

// // Payment info by registrationId (existing)
// // GET /api/user/payments/info/:registrationId
// router.get("/info/:registrationId", getPaymentInfo);

// // Apply coupon — "Apply" button on Payment Information screen
// // POST /api/user/payments/apply-coupon
// router.post("/apply-coupon", applyCoupon);

// // Create Razorpay order — "Pay now" button
// // POST /api/user/payments/create-order
// router.post("/create-order", createRazorPayOrder);

// // Verify payment — triggers Payment Successful screen
// // POST /api/user/payments/verify
// router.post("/verify", verifyRazorPayPayment);

// // Payment receipt
// // GET /api/user/payments/:registrationId
// router.get("/:registrationId", getPaymentDetails);

// export default router;

import {
  getPaymentInfoScreen,
  getPaymentInfo,
  applyCoupon,
  createRazorPayOrder,
  verifyRazorPayPayment,
  razorpayWebhook,
  getPaymentDetails,
} from "../../controllers/payment.controller.js";

import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// ── Webhook — NO auth, raw body handled in server.js ──────────
// POST /api/user/payments/webhook
router.post("/webhook", razorpayWebhook);

// ── All routes below require auth ─────────────────────────────
router.use(verifyToken);

// Payment Information screen (quantity selector + tier radio)
// GET /api/user/payments/screen-info/:eventId?ticketTier=VIP&quantity=1
router.get("/screen-info/:eventId", getPaymentInfoScreen);

// Payment info by registrationId (existing)
// GET /api/user/payments/info/:registrationId
router.get("/info/:registrationId", getPaymentInfo);

// Apply coupon — "Apply" button on Payment Information screen
// POST /api/user/payments/apply-coupon
router.post("/apply-coupon", applyCoupon);

// Create Razorpay order — "Pay now" button
// POST /api/user/payments/create-order
router.post("/create-order", createRazorPayOrder);

// Verify payment — triggers Payment Successful screen
// POST /api/user/payments/verify
router.post("/verify", verifyRazorPayPayment);

// Payment receipt
// GET /api/user/payments/:registrationId
router.get("/:registrationId", getPaymentDetails);

export default router;
