import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// Drives:
//   Suggested tab  → suggested connections
//   Requests tab   → incoming requests (Accept/Decline)
//   My Connections → confirmed connections
// ─────────────────────────────────────────────────────────────
const connectionSchema = new mongoose.Schema(
  {
    // Who sent the request
    sender: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
    },
    // Who received the request
    receiver: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
    },
    // pending   → request sent, not yet accepted (Requests tab)
    // accepted  → connected (My Connections)
    // declined  → rejected
    // withdrawn → sender cancelled before acceptance
    status: {
      type   : String,
      enum   : ['pending', 'accepted', 'declined', 'withdrawn'],
      default: 'pending',
      index  : true,
    },
  },
  { timestamps: true }
)

// One connection per pair — prevent duplicates
connectionSchema.index({ sender: 1, receiver: 1 }, { unique: true })

// Fast lookup: "all connections involving user X"
connectionSchema.index({ receiver: 1, status: 1 })
connectionSchema.index({ sender: 1,   status: 1 })

const Connection = mongoose.model('Connection', connectionSchema)
export default Connection