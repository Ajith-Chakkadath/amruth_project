import express from 'express'
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  getUnreadCount,
  deleteNotification,
  deleteAllNotifications,
} from '../../controllers/notification.controller.js'
import { verifyToken } from '../../middlewares/auth.middleware.js'
 
const notifRouter = express.Router()
notifRouter.use(verifyToken)
 
// Badge count on bell icon
// GET /api/user/notifications/unread-count
notifRouter.get('/unread-count', getUnreadCount)
 
// Notification screen list
// GET /api/user/notifications?page=1&limit=20&filter=all|unread
notifRouter.get('/', getNotifications)
 
// Tap notification → mark read (clears "New" badge)
// PUT /api/user/notifications/:notificationId/read
notifRouter.put('/:notificationId/read', markAsRead)
 
// Mark all read button
// PUT /api/user/notifications/read-all
notifRouter.put('/read-all', markAllAsRead)
 
// Delete one
// DELETE /api/user/notifications/:notificationId
notifRouter.delete('/:notificationId', deleteNotification)
 
// Delete all
// DELETE /api/user/notifications
notifRouter.delete('/', deleteAllNotifications)
 
export { notifRouter as notificationRoutes }