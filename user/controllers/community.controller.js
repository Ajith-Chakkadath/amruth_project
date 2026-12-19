import Community from "../models/Community.model.js";
import User from "../models/User.model.js";
import Connection from "../models/Connection.model.js";
import Registration from "../models/Registration.model.js";
import { uploadAudioToS3, uploadImageToS3 } from "../../config/s3.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { getIO } from "../../config/socket.js";
import CommunityMessage from "../models/CommunityMessage.model.js";
import { escapeRegex } from "../../utils/regex.js";


export const searchMembersToAdd = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { search, page = 1, limit = 20, excludeIds } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  // ── IDs to exclude from results ──────────────────────────
  // Always exclude self
  // Also exclude already-selected IDs so they disappear after tap
  const excludeList = [
    userId,
    ...(excludeIds ? excludeIds.split(",").filter(Boolean) : []),
  ];

  // ── Get user's connections to show "Connected" badge ─────
  // (Optional — just for showing a badge/label on frontend)
  const connections = await Connection.find({
    $or: [{ requester: userId }, { recipient: userId }],
    status: "accepted",
  })
    .select("requester recipient")
    .lean();

  const connectedUserIds = new Set(
    connections.map((c) =>
      c.requester.toString() === userId.toString()
        ? c.recipient.toString()
        : c.requester.toString(),
    ),
  );

  // ── Query ALL users on the platform ──────────────────────
  const userQuery = {
    _id: { $nin: excludeList }, // not self, not already selected
    isDeleted: { $ne: true },
    isBlocked: { $ne: true },
  };

  // Search by name or email (drives search bar)
  if (search?.trim()) {
    userQuery.$or = [
      { name: { $regex: escapeRegex(search.trim()), $options: "i" } },
      { email: { $regex: escapeRegex(search.trim()), $options: "i" } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(userQuery)
      .select("name email profileImage designation company")
      .sort({ name: 1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    User.countDocuments(userQuery),
  ]);

  return successResponse(res, 200, "Members fetched", {
    users: users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      profileImage: u.profileImage || null,
      // Subtitle shown below name on Add Member screen
      subtitle:
        u.designation && u.company
          ? `${u.designation} at ${u.company}`
          : u.designation || u.company || u.email,
      // Badge shown if this user is already your connection
      isConnection: connectedUserIds.has(u._id.toString()),
    })),
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: Number(page) * Number(limit) < total,
    },
  });
});

// ═════════════════════════════════════════════════════════════
// 2. SEARCH MEMBERS FOR EXISTING COMMUNITY
//    Shows ALL users on platform
//    Excludes: people already IN the community
//
//    GET /api/user/community/:communityId/members/search
//    ?search=robert&page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const searchMembersForExistingCommunity = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;
    const communityId = req.params.communityId;
    const { search, page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    // Verify community exists and user is a member
    const community = await Community.findOne({
      _id: communityId,
      "members.user": userId,
      isActive: true,
    }).lean();
    if (!community)
      return errorResponse(res, 404, "Community not found or access denied");

    // Exclude everyone already in this community
    const existingMemberIds = community.members.map((m) => m.user.toString());

    // Query ALL users — excluding existing members
    const userQuery = {
      _id: { $nin: existingMemberIds },
      isDeleted: { $ne: true },
      isBlocked: { $ne: true },
    };

    if (search?.trim()) {
      userQuery.$or = [
        { name: { $regex: escapeRegex(search.trim()), $options: "i" } },
        { email: { $regex: escapeRegex(search.trim()), $options: "i" } },
      ];
    }

    const [users, total] = await Promise.all([
      User.find(userQuery)
        .select("name email profileImage designation company")
        .sort({ name: 1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      User.countDocuments(userQuery),
    ]);

    return successResponse(res, 200, "Members fetched", {
      users: users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        profileImage: u.profileImage || null,
        subtitle:
          u.designation && u.company
            ? `${u.designation} at ${u.company}`
            : u.designation || u.company || u.email,
      })),
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
        hasMore: Number(page) * Number(limit) < total,
      },
    });
  },
);


export const createCommunity = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const { title, subtitle, memberIds = [] } = req.body;

  if (!title) {
    return errorResponse(res, 400, "Title is required");
  }

  const members = [
    {
      user: userId,
      model: "User",
      role: "admin",
    },
    ...memberIds.map((id) => ({
      user: id,
      model: "User",
      role: "member",
    })),
  ];

  const community = await Community.create({
    title,
    subtitle,
    createdBy: userId,
    createdByModel: "User",
    members,
    memberCount: members.length,
  });

  return successResponse(res, 201, "Community created", community);
});





export const getMyCommunities = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const communities = await Community.find({
    "members.user": userId,
    isActive: true,
  })
    .populate("members.user", "name profileImage")
    .sort({ updatedAt: -1 })
    .lean();

  return successResponse(res, 200, "Communities fetched", {
    communities: communities.map((c) => ({
      id: c._id,
      title: c.title,
      subtitle: c.subtitle || null,
      avatar: c.avatar || null,
      memberCount: c.members.length,
      lastMessage: c.lastMessage?.text ? c.lastMessage.text.slice(0, 60) : null,
      isAdmin: c.createdBy?.toString() === userId.toString(),
    })),
  });
});


export const getCommunityMembers = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { communityId } = req.params;

  // Check access
  const community = await Community.findOne({
    _id: communityId,
    "members.user": userId,
    isActive: true,
  })
    .populate(
      "members.user",
      "name email profileImage designation company"
    )
    .lean();

  if (!community) {
    return errorResponse(res, 404, "Community not found or access denied");
  }

  // Simple flat list (NO admin/member separation)
  const members = community.members.map((m) => ({
    id: m.user._id,
    name: m.user.name,
    email: m.user.email,
    profileImage: m.user.profileImage || null,
    designation: m.user.designation || null,
    company: m.user.company || null,
    role: m.role, // still useful for UI badge, but NOT separated
    joinedAt: m.joinedAt,
  }));

  return successResponse(res, 200, "Community members fetched", {
    communityId,
    totalMembers: members.length,
    members,
  });
});


export const getCommunityMessages = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { page = 1, limit = 30 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const community = await Community.findOne({
    _id: req.params.communityId,
    'members.user': userId,
    isActive: true,
  })

  if (!community) return errorResponse(res, 404, 'Community not found')

  const [messages, total] = await Promise.all([
    CommunityMessage.find({ communityId: community._id, isDeleted: false })
      .populate('sender', 'name profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    CommunityMessage.countDocuments({ communityId: community._id, isDeleted: false }),
  ])

  return successResponse(res, 200, 'Messages fetched', {
    community: {
      id: community._id,
      title: community.title,
      avatar: community.avatar,
      memberCount: community.members.length,
    },
    messages: messages.reverse(), // oldest → newest
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasMore: skip + Number(limit) < total,
    },
  })
})

export const sendMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { text } = req.body

  if (!text?.trim()) return errorResponse(res, 400, 'Message is required')

  const community = await Community.findOne({
    _id: req.params.communityId,
    'members.user': userId,
    isActive: true,
  })

  if (!community) return errorResponse(res, 404, 'Community not found')

  // ✅ create message
  const message = await CommunityMessage.create({
    communityId: community._id,
    sender: userId,
    messageType: 'text',
    text: text.trim(),
  })

  // ✅ update community cache
  community.lastMessage = {
    text: message.text,
    sender: userId,
    createdAt: message.createdAt,
  }
  community.messageCount += 1

  await community.save()

  try {
    getIO().to(`community:${req.params.communityId}`).emit('new_community_message', {
      communityId: req.params.communityId,
      message,
    })
  } catch {}

  return successResponse(res, 201, 'Message sent', { message })
})


export const sendImageMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id

  if (!req.file) return errorResponse(res, 400, 'Image file is required')

  const community = await Community.findOne({
    _id: req.params.communityId,
    'members.user': userId,
    isActive: true,
  })

  if (!community) return errorResponse(res, 404, 'Community not found')

  const uploaded = await uploadImageToS3(req.file, { folder: 'community/images' })

  const message = await CommunityMessage.create({
    communityId: community._id,
    sender: userId,
    messageType: 'image',
    text: req.body?.caption?.trim() || null,
    attachment: {
      url: uploaded.url,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
    },
  })

  community.lastMessage = {
    text: '📷 Image',
    sender: userId,
    createdAt: message.createdAt,
  }
  community.messageCount += 1

  await community.save()

  return successResponse(res, 201, 'Image sent', { message })
})

// ═════════════════════════════════════════════════════════════
// 9. SEND AUDIO MESSAGE
// ═════════════════════════════════════════════════════════════
export const sendAudioMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id

  if (!req.file) return errorResponse(res, 400, 'Audio file is required')

  const community = await Community.findOne({
    _id: req.params.communityId,
    'members.user': userId,
    isActive: true,
  })

  if (!community) return errorResponse(res, 404, 'Community not found')

  const uploaded = await uploadAudioToS3(req.file, { folder: 'community/audio' })

  const message = await CommunityMessage.create({
    communityId: community._id,
    sender: userId,
    messageType: 'audio',
    attachment: {
      url: uploaded.url,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      duration: req.body?.duration ? Number(req.body.duration) : null,
    },
  })

  community.lastMessage = {
    text: '🎵 Audio',
    sender: userId,
    createdAt: message.createdAt,
  }
  community.messageCount += 1

  await community.save()

  return successResponse(res, 201, 'Audio sent', { message })
})

// ═════════════════════════════════════════════════════════════
// 10. DELETE MESSAGE
// ═════════════════════════════════════════════════════════════
export const deleteMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { communityId, messageId } = req.params

  const message = await CommunityMessage.findOne({
    _id: messageId,
    communityId,
    sender: userId,
  })

  if (!message) return errorResponse(res, 404, 'Message not found')

  message.isDeleted = true
  message.deletedAt = new Date()

  await message.save()

  try {
    getIO().to(`community:${communityId}`).emit('community_message_deleted', {
      communityId,
      messageId,
    })
  } catch {}

  return successResponse(res, 200, 'Message deleted')
})

// ═════════════════════════════════════════════════════════════
// 11. LEAVE COMMUNITY
// ═════════════════════════════════════════════════════════════
export const leaveCommunity = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const community = await Community.findOne({
    _id: req.params.communityId,
    isActive: true,
  });
  if (!community) return errorResponse(res, 404, "Community not found");

  if (community.createdBy.toString() === userId.toString())
    return errorResponse(
      res,
      400,
      "Creator cannot leave. Delete the community instead.",
    );

  community.members = community.members.filter(
    (m) => m.user.toString() !== userId.toString(),
  );
  await community.save();
  return successResponse(res, 200, "You have left the community");
});

export const deleteCommunity = asyncHandler(async (req, res) => {
  const userId          = req.user.id
  const { communityId } = req.params

  const community = await Community.findOne({ _id: communityId, isActive: true })
  if (!community) return errorResponse(res, 404, 'Community not found')

  if (community.createdBy.toString() !== userId.toString()) {
    return errorResponse(res, 403, 'Only the creator can delete this community')
  }

  await Community.findByIdAndUpdate(communityId, { $set: { isActive: false } })

  try {
    getIO().to(`community:${communityId}`).emit('community_deleted', { communityId, title: community.title })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Community deleted successfully')
})

// ─────────────────────────────────────────────────────────────
// PRIVATE HELPER: update community last message + unread counts
// ─────────────────────────────────────────────────────────────
const _updateCommunityLastMessage = async (community, senderId, previewText, createdAt) => {
  const otherMembers = community.members
    .filter((m) => m.user.toString() !== senderId.toString())
    .map((m) => m.user.toString())

  const unreadUpdate = {}
  otherMembers.forEach((memberId) => {
    unreadUpdate[`unreadCounts.${memberId}`] =
      (community.unreadCounts?.get?.(memberId) || 0) + 1
  })

  await Community.findByIdAndUpdate(community._id, {
    $inc: { messageCount: 1 },
    $set: {
      lastMessage: { text: previewText.slice(0, 100), sender: senderId, createdAt },
      ...unreadUpdate,
    },
  })
}
