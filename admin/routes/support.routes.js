import express from 'express'
import {
  getSupportOverview,
  getTicketDetail,
  replyToTicket,
  updateTicketStatus,
} from '../controllers/support.controller.js'

import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getSupportOverview)
router.get('/:ticketId', verifyAdminToken, getTicketDetail)
router.post('/:ticketId/reply', verifyAdminToken, replyToTicket)
router.patch('/:ticketId/status', verifyAdminToken, updateTicketStatus)

export default router