// import mongoose from 'mongoose'

// // ─────────────────────────────────────────────────────────────
// // Community model
// // Drives: Community list, Create Community, Community Chat
// // ─────────────────────────────────────────────────────────────
// const communitySchema = new mongoose.Schema(
//   {
//     title: {
//       type    : String,
//       required: true,
//       trim    : true,
//       maxlength: 100,
//     },

//     // Subtitle shown on community list card
//     // e.g. "Subaru Forester Owners Forum"
//     subtitle: { type: String, default: null, trim: true },

//     description: { type: String, default: null },

//     // Community avatar shown on list + chat header
//     avatar: { type: String, default: null },  // S3 URL

//     // Creator of the community
//     createdBy: {
//       type    : mongoose.Schema.Types.ObjectId,
//       ref     : 'User',
//       required: true,
//       // index   : true,
//     },

//     // Members array — kept light (no messages embedded)
//     members: [
//       {
//         user    : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//         role    : { type: String, enum: ['admin', 'member'], default: 'member' },
//         joinedAt: { type: Date, default: Date.now },
//       },
//     ],

//     // Cached counts — avoids expensive count queries
//     memberCount  : { type: Number, default: 0 },
//     messageCount : { type: Number, default: 0 },

//     // Last message preview for community list
//     lastMessage: {
//       text     : { type: String, default: null },
//       sender   : { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
//       createdAt: { type: Date, default: null },
//     },

//     // Unread count per member — stored as Map { userId: count }
//     unreadCounts: { type: Map, of: Number, default: {} },

//     isActive: { type: Boolean, default: true },
//   },
//   { timestamps: true }
// )

// communitySchema.index({ createdBy: 1 })
// communitySchema.index({ 'members.user': 1 })
// communitySchema.index({ createdAt: -1 })

// const Community = mongoose.model('Community', communitySchema)
// export default Community

import mongoose from "mongoose";

const communitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    subtitle: {
      type: String,
      default: null,
    },

    description: {
      type: String,
      default: null,
    },

    avatar: {
      type: String,
      default: null,
    },

    // 🔥 WHO CREATED (User or Organizer)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "createdByModel",
    },

    createdByModel: {
      type: String,
      required: true,
      enum: ["User", "Organizer"],
    },

    // 🔥 MEMBERS (User + Organizer)
    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
          refPath: "members.model",
        },
        model: {
          type: String,
          required: true,
          enum: ["User", "Organizer"],
        },
        role: {
          type: String,
          enum: ["admin", "member"],
          default: "member",
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    memberCount: {
      type: Number,
      default: 0,
    },

    messageCount: {
      type: Number,
      default: 0,
    },

    lastMessage: {
      text: String,
      sender: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: "lastMessage.senderModel",
      },
      senderModel: {
        type: String,
        enum: ["User", "Organizer"],
      },
      createdAt: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Community", communitySchema);
