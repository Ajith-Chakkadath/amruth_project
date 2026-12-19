import mongoose from "mongoose";

// ─────────────────────────────────────────────────────────────
// DirectConversation — one record per pair of users
// Drives: Message screen list (conversation list)
// ─────────────────────────────────────────────────────────────
const directConversationSchema = new mongoose.Schema(
  {
    // Always sorted: participants[0] < participants[1] for uniqueness
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    // Last message preview shown on Message list screen
    lastMessage: {
      text: { type: String, default: null },
      sender: { type: mongoose.Schema.Types.ObjectId, default: null },
      createdAt: { type: Date, default: null },
      // "image" | "audio" | "text" — drives preview icon
      type: { type: String, default: "text" },
    },

    // Unread count per participant — { userId: count }
    unreadCounts: { type: Map, of: Number, default: {} },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// One conversation per pair
directConversationSchema.index({ participants: 1 });
directConversationSchema.index({ participants: 1, updatedAt: -1 });

export const DirectConversation = mongoose.model(
  "DirectConversation",
  directConversationSchema,
);

// ─────────────────────────────────────────────────────────────
// DirectMessage — individual messages
// Drives: Chat screen bubbles (Jenny Wilson chat)
// ─────────────────────────────────────────────────────────────
const directMessageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DirectConversation",
      required: true,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // text | image | audio
    messageType: {
      type: String,
      enum: ["text", "image", "audio"],
      default: "text",
    },

    text: { type: String, default: null, maxlength: 2000 },

    // For image/audio messages
    attachment: {
      url: { type: String, default: null },
      filename: { type: String, default: null },
      mimeType: { type: String, default: null },
      size: { type: Number, default: null },
      duration: { type: Number, default: null }, // audio seconds
    },

    isRead: { type: Boolean, default: false, index: true },
    readAt: { type: Date, default: null },

    isEdited: { type: Boolean, default: false },
    editedAt: { type: Date, default: null },

    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

directMessageSchema.index({ conversationId: 1, createdAt: 1 });
directMessageSchema.index({ conversationId: 1, createdAt: -1 });
directMessageSchema.index({ conversationId: 1, isRead: 1 });

export const DirectMessage = mongoose.model(
  "DirectMessage",
  directMessageSchema,
);
