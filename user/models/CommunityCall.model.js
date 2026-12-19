import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// CommunityCall Model
// Tracks every video/audio call in a community
//
// Flow:
//   ringing  → caller initiated, waiting for others to join
//   active   → at least one member accepted and joined
//   ended    → call finished
//   missed   → no one accepted (timeout)
//   declined → all members declined
// ─────────────────────────────────────────────────────────────
const communityCallSchema = new mongoose.Schema(
  {
    communityId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Community',
      required: true,
      index   : true,
    },

    // VideoSDK room details
    roomId   : { type: String, required: true, unique: true },
    callType : { type: String, enum: ['video', 'audio'], required: true },

    // Who started the call
    initiator: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
    },

    status: {
      type   : String,
      enum   : ['ringing', 'active', 'ended', 'missed', 'declined'],
      default: 'ringing',
    },

    // Members who joined the call
    participants: [
      {
        user    : { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        joinedAt: { type: Date },
        leftAt  : { type: Date, default: null },
      },
    ],

    // Members who declined
    declinedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

    startedAt: { type: Date, default: null },   // when first person joined
    endedAt  : { type: Date, default: null },   // when call ended
    duration : { type: Number, default: 0 },    // seconds
  },
  { timestamps: true }
)

communityCallSchema.index({ communityId: 1, createdAt: -1 })
// communityCallSchema.index({ roomId: 1 })

export default mongoose.model('CommunityCall', communityCallSchema)


