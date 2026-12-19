import OrganizerNotification from '../models/Notification.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import mongoose from "mongoose";

// ─────────────────────────────────────────
// FORMATTER
// ─────────────────────────────────────────
const fmt = (n) => ({
  id       : n._id,
  type     : n.type,
  title    : n.title,
  body     : n.body,
  isRead   : n.isRead,
  showBadge: !n.isRead,
  refId    : n.refId    || null,
  refType  : n.refType  || null,
  data     : n.data     || {},
  createdAt: n.createdAt,
})

// ─────────────────────────────────────────
// GET UNREAD COUNT
// ─────────────────────────────────────────
export const getUnreadCount = asyncHandler(async (req, res) => {
  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);

  const unreadCount = await OrganizerNotification.countDocuments({
    organizerId: organizerObjectId,
    isRead: false,
  });

  return successResponse(res, 200, 'Unread count fetched', { unreadCount });
});

// ─────────────────────────────────────────
// GET NOTIFICATIONS
// ─────────────────────────────────────────
export const getNotifications = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, filter } = req.query;

  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);
  const skip = (Number(page) - 1) * Number(limit);

  const query = { organizerId: organizerObjectId };

  if (filter === 'unread') query.isRead = false;

  const [notifications, total, unreadCount] = await Promise.all([
    OrganizerNotification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    OrganizerNotification.countDocuments(query),

    OrganizerNotification.countDocuments({
      organizerId: organizerObjectId,
      isRead: false,
    }),
  ]);

  return successResponse(res, 200, 'Notifications fetched', {
    unreadCount,
    notifications: notifications.map(fmt),
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: Number(page) * Number(limit) < total,
    },
  });
});

// ─────────────────────────────────────────
// MARK ONE AS READ
// ─────────────────────────────────────────
export const markOneAsRead = asyncHandler(async (req, res) => {
  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);

  const notif = await OrganizerNotification.findOneAndUpdate(
    {
      _id: req.params.notifId,
      organizerId: organizerObjectId,
    },
    { $set: { isRead: true } },
    { new: true }
  );

  if (!notif) return errorResponse(res, 404, 'Notification not found');

  return successResponse(res, 200, 'Notification marked as read', {
    id: notif._id,
    isRead: true,
  });
});

// ─────────────────────────────────────────
// MARK ALL AS READ
// ─────────────────────────────────────────
export const markAllAsRead = asyncHandler(async (req, res) => {
  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);

  const result = await OrganizerNotification.updateMany(
    {
      organizerId: organizerObjectId,
      isRead: false,
    },
    { $set: { isRead: true } }
  );

  return successResponse(res, 200, 'All notifications marked as read', {
    updatedCount: result.modifiedCount,
  });
});

// ─────────────────────────────────────────
// DELETE ONE
// ─────────────────────────────────────────
export const deleteOne = asyncHandler(async (req, res) => {
  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);

  const notif = await OrganizerNotification.findOneAndDelete({
    _id: req.params.notifId,
    organizerId: organizerObjectId,
  });

  if (!notif) return errorResponse(res, 404, 'Notification not found');

  return successResponse(res, 200, 'Notification deleted');
});

// ─────────────────────────────────────────
// DELETE ALL
// ─────────────────────────────────────────
export const deleteAll = asyncHandler(async (req, res) => {
  const organizerObjectId = new mongoose.Types.ObjectId(req.organizer.id);

  const result = await OrganizerNotification.deleteMany({
    organizerId: organizerObjectId,
  });

  return successResponse(res, 200, 'All notifications deleted', {
    deletedCount: result.deletedCount,
  });
});