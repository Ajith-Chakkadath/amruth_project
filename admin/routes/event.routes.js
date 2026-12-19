import express from 'express'
import {
  getEvents,
  getEventDetail,
  updateEventStatus,
  deleteEvent,
  
} from '../controllers/event.controller.js'

import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

router.get('/', verifyAdminToken, getEvents)
router.get('/:eventId', verifyAdminToken, getEventDetail)
router.patch('/:eventId/status', verifyAdminToken, updateEventStatus)
router.delete('/:eventId', verifyAdminToken, deleteEvent)


export default router
