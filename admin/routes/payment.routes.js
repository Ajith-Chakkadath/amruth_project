import express from "express"
import { getTransactions } from "../controllers/adminPayment.controller.js"
import { verifyAdminToken } from "../middleware/adminAuth.middleware.js"

const router = express.Router()

// ❌ DON'T add /payments again here
router.get("/", verifyAdminToken, getTransactions)

export default router
