// import mongoose from 'mongoose'

// // ─────────────────────────────────────────────────────────────
// // OrganizerCall Model
// //
// // Organizer can make calls from:
// //   1. Community chat header (📹 📞 icons) → callContext: 'community'
// //   2. Direct message chat header           → callContext: 'direct'
// //   3. Attendees screen → Message button    → callContext: 'direct'
// //
// // Status flow:
// //   ringing → active → ended
// //   ringing → missed  (no one answered)
// //   ringing → declined (all declined)
// // ─────────────────────────────────────────────────────────────
// const organizerCallSchema = new mongoose.Schema(
//   {
//     // Who initiated the call
//     organizerId: {
//       type    : mongoose.Schema.Types.ObjectId,
//       ref     : 'Organizer',
//       required: true,
//       index   : true,
//     },

//     // VideoSDK room
//     roomId  : { type: String, required: true, unique: true },
//     callType: { type: String, enum: ['video', 'audio'], required: true },

//     // WHERE the call was started from
//     callContext: {
//       type   : String,
//       enum   : ['community', 'direct'],
//       required: true,
//     },

//     // For community calls — which community
//     communityId: {
//       type   : mongoose.Schema.Types.ObjectId,
//       ref    : 'Community',
//       default: null,
//     },

//     // For direct calls — which user is being called
//     targetUserId: {
//       type   : mongoose.Schema.Types.ObjectId,
//       ref    : 'User',
//       default: null,
//     },

//     status: {
//       type   : String,
//       enum   : ['ringing', 'active', 'ended', 'missed', 'declined'],
//       default: 'ringing',
//     },

//     // Who joined the call
//     participants: [
//       {
//         participantId  : { type: mongoose.Schema.Types.ObjectId, required: true },
//         participantType: { type: String, enum: ['organizer', 'user'], required: true },
//         joinedAt       : { type: Date },
//         leftAt         : { type: Date, default: null },
//       },
//     ],

//     declinedBy: [
//       {
//         userId    : { type: mongoose.Schema.Types.ObjectId },
//         declinedAt: { type: Date, default: Date.now },
//       },
//     ],

//     startedAt: { type: Date, default: null },
//     endedAt  : { type: Date, default: null },
//     duration : { type: Number, default: 0 },   // seconds
//   },
//   { timestamps: true }
// )

// organizerCallSchema.index({ organizerId: 1, createdAt: -1 })
// organizerCallSchema.index({ roomId: 1 })
// organizerCallSchema.index({ communityId: 1, status: 1 })
// organizerCallSchema.index({ targetUserId: 1, status: 1 })

// export default mongoose.model('OrganizerCall', organizerCallSchema)