import mongoose from "mongoose";

// Drives "Blocked" screen — list of blocked users with Unblock button
const blockedUserSchema = new mongoose.Schema(
  {
    // The user who blocked
    blockedBy: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "User",
      required: true,
    },
    // The user who was blocked
    blockedUser: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "User",
      required: true,
    },
  },
  { timestamps: true }
);

// One block per pair
blockedUserSchema.index({ blockedBy: 1, blockedUser: 1 }, { unique: true });

const BlockedUser = mongoose.model("BlockedUser", blockedUserSchema);
export default BlockedUser;