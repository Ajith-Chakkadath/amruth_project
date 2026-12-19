import express from 'express'
import { getAnalytics } from '../controllers/analytics.controller.js'
import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getAnalytics)

export default router