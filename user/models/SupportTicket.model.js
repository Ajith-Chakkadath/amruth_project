import mongoose from "mongoose";

const supportTicketSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    // FIX: match controller naming
    userRole: {
      type: String,
      enum: ["user", "organizer"],
      required: true,
    },

    type: {
      type: String,
      enum: ["email", "live_chat"],
      default: "live_chat",
    },

    subject: { type: String, default: null },

    status: {
      type: String,
      enum: ["open", "pending", "closed"],
      default: "open",
      index: true,
    },

    isAgentOnline: { type: Boolean, default: true },

    totalMessages: { type: Number, default: 0 },
    unreadByUser: { type: Number, default: 0 },
    unreadByAdmin: { type: Number, default: 0 },

    lastMessage: {
      text: String,
      sender: String,
      createdAt: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model("SupportTicket", supportTicketSchema);