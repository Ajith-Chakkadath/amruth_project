import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import CheckIn from "../models/CheckIn.model.js";
import Registration from "../models/Registration.model.js";
import BlockedUser from "../models/BlockedUser.model.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { uploadImageToS3 } from "../../config/s3.js";
import mongoose from "mongoose";
import Connection from "../models/Connection.model.js";

// ─────────────────────────────────────────────────────────────
// Matches organizer pattern: successResponse / errorResponse
// ─────────────────────────────────────────────────────────────

// ✅ Get Profile
// Screen: Profile screen
// Shows: avatar, name, designation, company, bio,
//        interests chips, stats (My Events, Connections, Attended)
// export const getProfile = asyncHandler(async (req, res) => {
//   const user = await User.findById(req.user.id).select('-password')

//   if (!user) {
//     return errorResponse(res, 404, 'User not found')
//   }

//   // Stats row counts
//   const [myEvents, attended] = await Promise.all([
//     Registration.countDocuments({
//       user  : req.user.id,
//       status: { $in: ['confirmed', 'pending'] },
//     }),
//     Registration.countDocuments({
//       user  : req.user.id,
//       status: 'confirmed',
//     }),
//   ])

//   const connections = user.connections?.length || 0

//   return successResponse(res, 200, 'Profile fetched', {
//     id          : user._id,
//     name        : user.name,
//     email       : user.email,
//     phone       : user.phone        || null,
//     profileImage: user.profileImage || null,
//     designation : user.designation  || null,   // "Senior Product Manager"
//     company     : user.company      || null,   // "TechCorp Inc."
//     bio         : user.bio          || null,
//     interests   : user.interests    || [],     // ["Tech", "Startup", "AI/ML"]
//     notificationsEnabled: user.notificationsEnabled ?? true,
//     profileCompleted    : user.profileCompleted    ?? false,
//     // Stats: 12 My Events | 190 Connections | 07 Attended
//     stats: {
//       myEvents,
//       connections,
//       attended,
//     },
//   })
// })
export const getProfile = asyncHandler(async (req, res) => {
  // 🔐 Validate user id
  if (!req.user?.id) {
    return errorResponse(res, 401, "Unauthorized");
  }

  const userId = new mongoose.Types.ObjectId(req.user.id);

  // 👤 Get user
  const user = await User.findById(userId).select("-password");

  if (!user) {
    return errorResponse(res, 404, "User not found");
  }

  // 📊 Stats (INCLUDING CONNECTIONS ✅)
  const [myEvents, attended, connections] = await Promise.all([
    // Total registered (pending + confirmed)
    Registration.countDocuments({
      userId: userId,
      paymentStatus: "completed",
    }),

    // Only confirmed attended
    (async () => {
      const online = await Registration.countDocuments({
        userId,
        attendanceStatus: "attended",
      });

      const physical = await CheckIn.countDocuments({
        userId,
        isCheckedIn: true,
      });

      return online + physical;
    })(),

    // ✅ ONLY ACCEPTED CONNECTIONS COUNT
    Connection.countDocuments({
      $or: [{ sender: userId }, { receiver: userId }],
      status: "accepted",
    }),
  ]);

  // ✅ Response
  return successResponse(res, 200, "Profile fetched", {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone || null,
    profileImage: user.profileImage || null,
    designation: user.designation || null,
    company: user.company || null,
    bio: user.bio || null,
    interests: user.interests || [],
    notificationsEnabled: user.notificationsEnabled ?? true,
    profileCompleted: user.profileCompleted ?? false,

    stats: {
      myEvents,
      connections, // ✅ now correct
      attended,
    },
  });
});

export const getMyConnections = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  if (!userId) {
    return errorResponse(res, 401, "Unauthorized");
  }

  const userObjectId = new mongoose.Types.ObjectId(userId);

  // ✅ find all accepted connections
  const connections = await Connection.find({
    status: "accepted",
    $or: [{ sender: userObjectId }, { receiver: userObjectId }],
  })
    .populate("sender", "name designation company profileImage")
    .populate("receiver", "name designation company profileImage")
    .lean();

  // ✅ extract ONLY connected users (not relation data)
  const connectedUsers = connections.map((conn) => {
    const connected =
      conn.sender._id.toString() === userId ? conn.receiver : conn.sender;

    return {
      id: connected._id,
      name: connected.name,
      designation: connected.designation || null,
      company: connected.company || null,
      profileImage: connected.profileImage || null,
      subtitle:
        connected.designation && connected.company
          ? `${connected.designation} at ${connected.company}`
          : connected.designation || connected.company || null,
    };
  });

  return successResponse(
    res,
    200,
    "Connected members fetched successfully",
    connectedUsers,
  );
});

// ✅ Complete Profile (called after signup — matches organizer completeProfile pattern)
// Screen: Profile setup after registration
// Fields: profileImage, designation, company, bio, interests, location
export const completeProfile = asyncHandler(async (req, res) => {
  const userId = req.user?._id || req.user?.id;

  if (!userId) {
    return errorResponse(res, 401, "User not authenticated");
  }

  const { name, designation, bio } = req.body;

  if (!name || !designation) {
    return errorResponse(res, 400, "Name and designation are required");
  }

  const updateData = {
    name,
    designation,
    bio,
    profileCompleted: false,
  };

  // Profile Image Upload
  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, {
      folder: "user/profile",
    });
    updateData.profileImage = uploaded.url;
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    { new: true },
  );

  if (!user) {
    return errorResponse(res, 404, "User not found");
  }

  return successResponse(res, 200, "Profile setup complete", user);
});

export const saveInterests = asyncHandler(async (req, res) => {
  const userId = req.user.id; // from auth middleware
  const { interests } = req.body;

  if (!interests || interests.length === 0) {
    return errorResponse(res, 400, "Please select at least one interest");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    {
      interests,
      profileCompleted: true,
    },
    { new: true },
  );

  return successResponse(res, 200, "Interests saved", user);
});

// ✅ Update Profile
// Screen: Edit Profile → Change Edit button
// Fields: profileImage, name, designation, bio
export const updateProfile = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { name, designation, bio } = req.body;

  if (name !== undefined && !name.trim()) {
    return errorResponse(res, 400, "Name cannot be empty");
  }

  const updateData = {};
  if (name !== undefined) updateData.name = name.trim();
  if (designation !== undefined) updateData.designation = designation;

  if (bio !== undefined) updateData.bio = bio;

  //   if (interests !== undefined) {
  //     try {
  //       updateData.interests = typeof interests === 'string'
  //         ? JSON.parse(interests)
  //         : interests
  //     } catch {
  //       updateData.interests = [interests]
  //     }
  //   }

  // Profile image upload — same as organizer pattern
  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, {
      folder: "user/profiles",
    });
    updateData.profileImage = uploaded.url;
  }

  const updated = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    { new: true },
  ).select("-password");

  if (!updated) {
    return errorResponse(res, 404, "User not found");
  }

  return successResponse(res, 200, "Profile updated", {
    id: updated._id,
    name: updated.name,
    email: updated.email,
    profileImage: updated.profileImage || null,
    designation: updated.designation || null,
    company: updated.company || null,
    bio: updated.bio || null,
    interests: updated.interests || [],
  });
});

// ✅ Change Password
// Screen: Account Settings → Change Password
// Fields: currentPassword, newPassword, confirmPassword
export const changePassword = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    return errorResponse(
      res,
      400,
      "Current password, new password and confirm password are required",
    );
  }
  if (newPassword !== confirmPassword) {
    return errorResponse(
      res,
      400,
      "New password and confirm password do not match",
    );
  }
  if (newPassword.length < 6) {
    return errorResponse(
      res,
      400,
      "New password must be at least 6 characters",
    );
  }
  if (newPassword === currentPassword) {
    return errorResponse(
      res,
      400,
      "New password must be different from current password",
    );
  }

  const user = await User.findById(userId).select("+password");
  if (!user) {
    return errorResponse(res, 404, "User not found");
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    return errorResponse(res, 400, "Current password is incorrect");
  }

  user.password = newPassword;
  await user.save();

  return successResponse(res, 200, "Password changed successfully");
});

// ✅ Toggle Notifications
// Screen: Account Settings → Notification toggle
export const toggleNotifications = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { enabled } = req.body;

  if (typeof enabled !== "boolean") {
    return errorResponse(res, 400, "enabled must be true or false");
  }

  await User.findByIdAndUpdate(userId, {
    $set: { notificationsEnabled: enabled },
  });

  return successResponse(
    res,
    200,
    `Notifications ${enabled ? "enabled" : "disabled"}`,
    {
      notificationsEnabled: enabled,
    },
  );
});

// ✅ Delete Account
// Screen: Account Settings → Delete Account
export const deleteAccount = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const user = await User.findById(userId);

  if (!user) {
    return errorResponse(res, 404, "User not found");
  }

  // Already deleted check
  if (user.isDeleted) {
    return errorResponse(res, 400, "Account already deleted");
  }

  await User.findByIdAndUpdate(userId, {
    $set: {
      isDeleted: true,
      isActive: false,
      deletedAt: new Date(),
      email: `deleted_${userId}@deleted.com`,
    },
    $unset: {
      refreshToken: 1,
      deviceToken: 1,
    },
  });

  // Clear cookie
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === 'production',
    path: "/",
  });

  return successResponse(res, 200, "Account deleted successfully");
});

// ✅ Get Blocked Users
// Screen: Account Settings → Blocked
// Shows: list of blocked users with Unblock button
export const getBlockedUsers = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const blocked = await BlockedUser.find({ blockedBy: userId })
    .populate("blockedUser", "name designation company profileImage")
    .sort({ createdAt: -1 })
    .lean();

  return successResponse(
    res,
    200,
    "Blocked users fetched",
    blocked.map((b) => ({
      id: b._id,
      blockedAt: b.createdAt,
      user: {
        id: b.blockedUser._id,
        name: b.blockedUser.name,
        // "CEO at TechVentures" shown below name on Blocked screen
        subtitle:
          b.blockedUser.designation && b.blockedUser.company
            ? `${b.blockedUser.designation} at ${b.blockedUser.company}`
            : b.blockedUser.designation || b.blockedUser.company || null,
        profileImage: b.blockedUser.profileImage || null,
      },
    })),
  );
});

// ✅ Block User
export const blockUser = asyncHandler(async (req, res) => {
  const blockedById = req.user.id;
  const targetUserId = req.params.userId;

  if (blockedById === targetUserId) {
    return errorResponse(res, 400, "You cannot block yourself");
  }

  const targetUser = await User.findById(targetUserId).select("name");
  if (!targetUser) {
    return errorResponse(res, 404, "User not found");
  }

  const existing = await BlockedUser.findOne({
    blockedBy: blockedById,
    blockedUser: targetUserId,
  });
  if (existing) {
    return errorResponse(res, 400, "User is already blocked");
  }

  await BlockedUser.create({
    blockedBy: blockedById,
    blockedUser: targetUserId,
  });

  return successResponse(res, 200, `${targetUser.name} has been blocked`);
});

// ✅ Unblock User
// Screen: Blocked → "Unblock" button
export const unblockUser = asyncHandler(async (req, res) => {
  const blockedById = req.user.id;
  const targetUserId = req.params.userId;

  const result = await BlockedUser.findOneAndDelete({
    blockedBy: blockedById,
    blockedUser: targetUserId,
  });

  if (!result) {
    return errorResponse(res, 404, "Block record not found");
  }

  return successResponse(res, 200, "User unblocked successfully");
});

// ✅ Logout
// Screen: Profile → Log Out button
export const logout = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  await User.findByIdAndUpdate(userId, {
    $unset: {
      deviceToken: 1,
      refreshToken: 1,
    },
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === 'production',
    path: "/",
  });

  return successResponse(res, 200, "Logged out successfully");
});
