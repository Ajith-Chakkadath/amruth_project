import express from 'express'
import {
  getUnreadCount,
  getNotifications,
  markOneAsRead,
  markAllAsRead,
  deleteOne,
  deleteAll,
} from '../controllers/notification.controller.js'
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'

const router = express.Router()
router.use(verifyOrganizerToken)

router.get('/unread-count', getUnreadCount)   // Bell badge
router.get('/',             getNotifications) // Notification screen
router.put('/read-all',     markAllAsRead)    // Mark all read
router.put('/:notifId/read', markOneAsRead)   // Mark one read
router.delete('/',          deleteAll)        // Delete all
router.delete('/:notifId',  deleteOne)        // Delete one

export default router