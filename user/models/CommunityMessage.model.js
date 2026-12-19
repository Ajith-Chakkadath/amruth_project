import mongoose from 'mongoose'

const communityMessageSchema = new mongoose.Schema(
  {
    communityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Community',
      required: true,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    messageType: {
      type: String,
      enum: ['text', 'image', 'audio', 'file'],
      default: 'text',
    },

    text: {
      type: String,
      maxlength: 2000,
      validate: {
        validator: function (v) {
          if (this.messageType === 'text') return !!v
          return true
        },
      },
    },

    attachment: {
      url: {
        type: String,
        validate: {
          validator: function (v) {
            if (['image', 'audio', 'file'].includes(this.messageType)) {
              return !!v
            }
            return true
          },
        },
      },
      key: String,
      filename: String,
      mimeType: String,
      size: Number,
      duration: Number,
      width: Number,
      height: Number,
      thumbnail: String,
    },

    deliveredTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
)

// ✅ optimized indexes
communityMessageSchema.index({ communityId: 1, createdAt: -1 })
communityMessageSchema.index({ sender: 1, createdAt: -1 })

export default mongoose.model('CommunityMessage', communityMessageSchema)