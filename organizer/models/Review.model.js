import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// Review — User reviews for organizer events
// Screen: Profile → Recent Review section
//         (Dianne Russell ★★★★, Theresa Webb ★★★★★)
// ─────────────────────────────────────────────────────────────
const reviewSchema = new mongoose.Schema(
  {
    organizer: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
      index   : true,
    },

    event: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Event',
      required: true,
    },

    user: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
    },

    rating : { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, maxlength: 1000 },

    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
)

// One review per user per event
reviewSchema.index({ event: 1, user: 1 }, { unique: true })
reviewSchema.index({ organizer: 1, createdAt: -1 })

const Review = mongoose.model('Review', reviewSchema)
export default Review