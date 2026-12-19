import mongoose from "mongoose";

// Drives bookmark icon on event cards + "Save" tab in My Events
const savedEventSchema = new mongoose.Schema(
  {
    userId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "User",
      required: true,
    },
    eventId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : "Event",
      required: true,
    },
  },
  { timestamps: true }
);

// One save per user per event
savedEventSchema.index({ userId: 1, eventId: 1 }, { unique: true });

const SavedEvent = mongoose.model("SavedEvent", savedEventSchema);
export default SavedEvent;