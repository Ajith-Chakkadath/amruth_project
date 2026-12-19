import express from 'express'
import { getDashboard } from '../controllers/dashboard.controller.js'
import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getDashboard)

export default router