import Notification from '../models/Notification.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

// ═════════════════════════════════════════════════════════════
// 1. GET NOTIFICATIONS
//    Screen: Notification screen
//    Shows: list with type icon, title, body, "New" badge, time
//
//    GET /api/user/notifications
//    ?page=1&limit=20&filter=all|unread
// ═════════════════════════════════════════════════════════════
export const getNotifications = asyncHandler(async (req, res) => {
  const userId              = req.user.id
  const { page = 1, limit = 20, filter = 'all' } = req.query
  const skip                = (Number(page) - 1) * Number(limit)

  const query = { userId }
  if (filter === 'unread') query.isRead = false

  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Notification.countDocuments(query),
    Notification.countDocuments({ userId, isRead: false }),
  ])

  return successResponse(res, 200, 'Notifications fetched', {
    // Total unread count shown as badge on notification bell icon
    unreadCount,
    notifications: notifications.map((n) => ({
      id       : n._id,
      type     : n.type,       // drives icon: event_reminder | new_message | connection_request
      title    : n.title,      // "Event Reminder"
      body     : n.body,       // "Tech Leaders Summit starts tomorrow at 10:00 AM"
      isRead   : n.isRead,     // false → show "New" badge
      refId    : n.refId    || null,
      refType  : n.refType  || null,
      data     : n.data     || null,
      createdAt: n.createdAt,  // frontend shows "1h ago"
    })),
    pagination: {
      total,
      page      : Number(page),
      limit     : Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore   : Number(page) * Number(limit) < total,
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 2. MARK NOTIFICATION AS READ
//    Clears "New" badge on tapped notification
//
//    PUT /api/user/notifications/:notificationId/read
// ═════════════════════════════════════════════════════════════
export const markAsRead = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const notificationId = req.params.notificationId

  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, userId },
    { $set: { isRead: true } },
    { new: true }
  )

  if (!notification) return errorResponse(res, 404, 'Notification not found')

  return successResponse(res, 200, 'Notification marked as read')
})

// ═════════════════════════════════════════════════════════════
// 3. MARK ALL AS READ
//    Clears all "New" badges at once
//
//    PUT /api/user/notifications/read-all
// ═════════════════════════════════════════════════════════════
export const markAllAsRead = asyncHandler(async (req, res) => {
  const userId = req.user.id

  await Notification.updateMany(
    { userId, isRead: false },
    { $set: { isRead: true } }
  )

  return successResponse(res, 200, 'All notifications marked as read')
})

// ═════════════════════════════════════════════════════════════
// 4. GET UNREAD COUNT
//    Drives notification bell badge number on home screen
//
//    GET /api/user/notifications/unread-count
// ═════════════════════════════════════════════════════════════
export const getUnreadCount = asyncHandler(async (req, res) => {
  const userId = req.user.id

  const count = await Notification.countDocuments({ userId, isRead: false })

  return successResponse(res, 200, 'Unread count fetched', { unreadCount: count })
})

// ═════════════════════════════════════════════════════════════
// 5. DELETE NOTIFICATION
//    DELETE /api/user/notifications/:notificationId
// ═════════════════════════════════════════════════════════════
export const deleteNotification = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const notificationId = req.params.notificationId

  const notification = await Notification.findOneAndDelete({ _id: notificationId, userId })
  if (!notification) return errorResponse(res, 404, 'Notification not found')

  return successResponse(res, 200, 'Notification deleted')
})

// ═════════════════════════════════════════════════════════════
// 6. DELETE ALL NOTIFICATIONS
//    DELETE /api/user/notifications
// ═════════════════════════════════════════════════════════════
export const deleteAllNotifications = asyncHandler(async (req, res) => {
  const userId = req.user.id
  await Notification.deleteMany({ userId })
  return successResponse(res, 200, 'All notifications deleted')
})