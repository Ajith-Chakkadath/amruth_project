// import mongoose from 'mongoose'

// // ─────────────────────────────────────────────────────────────
// // DirectCall Model
// // 1-on-1 video/audio call from chat screen
// //
// // Works for ALL combinations:
// //   user      → user
// //   user      → organizer
// //   organizer → user
// //   organizer → organizer
// //
// // callerType / receiverType = 'user' | 'organizer'
// // ─────────────────────────────────────────────────────────────
// const directCallSchema = new mongoose.Schema(
//   {
//     // VideoSDK room
//     roomId  : { type: String, required: true, unique: true },
//     callType: { type: String, enum: ['video', 'audio'], required: true },

//     // Who called
//     callerId    : { type: mongoose.Schema.Types.ObjectId, required: true },
//     callerType  : { type: String, enum: ['user', 'organizer'], required: true },
//     callerName  : { type: String, default: null },
//     callerImage : { type: String, default: null },

//     // Who was called
//     receiverId  : { type: mongoose.Schema.Types.ObjectId, required: true },
//     receiverType: { type: String, enum: ['user', 'organizer'], required: true },
//     receiverName: { type: String, default: null },
//     receiverImage: { type: String, default: null },

//     // Linked to the conversation (from message screen)
//     conversationId: {
//       type : mongoose.Schema.Types.ObjectId,
//       ref  : 'DirectConversation',
//       default: null,
//     },

//     status: {
//       type   : String,
//       enum   : ['ringing', 'active', 'ended', 'missed', 'declined', 'cancelled'],
//       default: 'ringing',
//     },

//     // Timestamps
//     startedAt: { type: Date, default: null }, // when receiver accepted
//     endedAt  : { type: Date, default: null },
//     duration : { type: Number, default: 0 },  // seconds
//   },
//   { timestamps: true }
// )

// directCallSchema.index({ callerId: 1, createdAt: -1 })
// directCallSchema.index({ receiverId: 1, createdAt: -1 })
// directCallSchema.index({ conversationId: 1 })
// directCallSchema.index({ roomId: 1 })

// export default mongoose.model('DirectCall', directCallSchema)


import mongoose from 'mongoose'

const directCallSchema = new mongoose.Schema(
  {
    // VideoSDK room
    roomId  : { type: String, required: true, unique: true },
    callType: { type: String, enum: ['video', 'audio'], required: true },

    // Caller
    callerId    : { type: mongoose.Schema.Types.ObjectId, required: true },
    callerType  : { type: String, enum: ['user', 'organizer'], required: true },
    callerName  : { type: String, default: null },
    callerImage : { type: String, default: null },

    // Receiver
    receiverId    : { type: mongoose.Schema.Types.ObjectId, required: true },
    receiverType  : { type: String, enum: ['user', 'organizer'], required: true },
    receiverName  : { type: String, default: null },
    receiverImage : { type: String, default: null },

    // Conversation reference
    conversationId: {
      type : mongoose.Schema.Types.ObjectId,
      ref  : 'DirectConversation',
      default: null,
    },

    // Call state
    status: {
      type   : String,
      enum   : ['ringing', 'active', 'ended', 'missed', 'declined', 'cancelled'],
      default: 'ringing',
    },

    // Timing
    startedAt: { type: Date, default: null }, // SET ONLY WHEN ACCEPTED
    endedAt  : { type: Date, default: null },
    duration : { type: Number, default: 0 },  // seconds
  },
  { timestamps: true }
)

// Indexes
directCallSchema.index({ callerId: 1, createdAt: -1 })
directCallSchema.index({ receiverId: 1, createdAt: -1 })
directCallSchema.index({ conversationId: 1 })

// ✅ IMPORTANT: Use existing collection
export default mongoose.model('DirectCall', directCallSchema, 'organizercalls')