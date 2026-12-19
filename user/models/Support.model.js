import mongoose from "mongoose";

const supportMessageSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SupportTicket",
      required: true,
      index: true,
    },

    senderType: {
      type: String,
      enum: ["user", "support", "system"],
      required: true,
    },

    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    text: {
      type: String,
      required: true,
      maxlength: 2000,
    },

    isRead: { type: Boolean, default: false, index: true },

    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

supportMessageSchema.index({ ticketId: 1, createdAt: -1 });

const SupportMessage = mongoose.model("SupportMessage", supportMessageSchema);
export default SupportMessage;