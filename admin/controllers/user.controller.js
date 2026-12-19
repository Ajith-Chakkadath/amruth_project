import User from "../../user/models/User.model.js";
import Registration from "../../user/models/Registration.model.js";
import Payment from "../../user/models/Payment.model.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { escapeRegex } from "../../utils/regex.js";

// ─────────────────────────────────────────────────────────────
// HELPER — format user row for table
// ─────────────────────────────────────────────────────────────
const formatUserRow = async (user) => {
  const [eventCount, spentResult] = await Promise.all([
    Registration.countDocuments({
      userId: user._id,
      status: "confirmed",
    }),
    Payment.aggregate([
      { $match: { userId: user._id, paymentStatus: "completed" } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]),
  ]);
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage || null,
    status: user.isBlocked ? "Block" : "Active",
    isBlocked: user.isBlocked || false,
    events: eventCount,
    totalSpent: spentResult[0]?.total || 0,
    totalSpentAmt: `$${(spentResult[0]?.total || 0).toFixed(2)}`,
    createdAt: user.createdAt,
  };
};

// ═════════════════════════════════════════════════════════════
// 1. GET ALL USERS
//    Screen: User Management — table with search/filter
//
//    GET /api/admin/users?search=&status=all|active|blocked&page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const getUsers = asyncHandler(async (req, res) => {
  const { search, status = "all", page = 1, limit = 20 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const query = { isDeleted: { $ne: true } };

  // Search by name or email
  if (search?.trim()) {
    query.$or = [
      { name: { $regex: escapeRegex(search.trim()), $options: "i" } },
      { email: { $regex: escapeRegex(search.trim()), $options: "i" } },
    ];
  }

  // Status filter
  if (status === "active") query.isBlocked = { $ne: true };
  if (status === "blocked") query.isBlocked = true;

  const [users, total] = await Promise.all([
    User.find(query)
      .select("name email profileImage isBlocked createdAt")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    User.countDocuments(query),
  ]);

  const formatted = await Promise.all(users.map(formatUserRow));

  return successResponse(res, 200, "Users fetched", {
    users: formatted,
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
// 2. GET USER DETAIL
//    GET /api/admin/users/:userId
// ═════════════════════════════════════════════════════════════
export const getUserDetail = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId)
    .select("-password -refreshToken")
    .lean();
  if (!user) return errorResponse(res, 404, "User not found");

  const row = await formatUserRow(user);
  return successResponse(res, 200, "User detail fetched", {
    user: {
      ...row,
      phone: user.phone,
      bio: user.bio,
      designation: user.designation,
      company: user.company,
    },
  });
});

// ═════════════════════════════════════════════════════════════
// 3. BLOCK / UNBLOCK USER
//    PATCH /api/admin/users/:userId/toggle-block
//    Body: { action: 'block' | 'unblock' }
// ═════════════════════════════════════════════════════════════
export const toggleUserBlock = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);

  if (!user) return errorResponse(res, 404, "User not found");

  user.isBlocked = !user.isBlocked;
  await user.save();

  return successResponse(res, 200, "User updated", {
    id: user._id,
    isBlocked: user.isBlocked,
  });
});

// ═════════════════════════════════════════════════════════════
// 4. DELETE USER
//    DELETE /api/admin/users/:userId
// ═════════════════════════════════════════════════════════════
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.userId, {
    $set: { isDeleted: true, deletedAt: new Date(), isBlocked: true },
  });
  if (!user) return errorResponse(res, 404, "User not found");
  return successResponse(res, 200, "User deleted successfully");
});
