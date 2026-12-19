import mongoose from 'mongoose'

const ticketTierSchema = new mongoose.Schema({
  name: { type: String, required: true }, // VIP, Early Bird, General
  price: { type: Number, required: true, default: 0 },
  quantity: { type: Number, required: true },
  sold: { type: Number, default: 0 },
})

const ruleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
})

const eventSchema = new mongoose.Schema(
  {
    // STEP 1 — Basic Info
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      maxlength: [3000, "Description cannot exceed 3000 characters"],
    },
    category: {
      type: String,
      trim: true,
    },
    coverImage: {
      type: String, // S3 URL
      default: null,
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organizer',
      required: true,
    },

    // STEP 2 — Date & Location
    startDate: {
      type: Date,
      required: false,
    },
    endDate: {
      type: Date,
    },
    startTime: {
      type: String, // "10:00 AM"
    },
    eventType: {
      type: String,
      enum: ['ticket', 'online'],
      required: false,
    },
    venueAddress: {
      type: String, // "123 Main St, San Francisco"
      default: null,
    },
    meetingLink: {
      type: String, // "https://meet.google.com/smz-pskh-wco"
      default: null,
    },

    // STEP 3 — Tickets
    ticketType: {
      type: String,
      enum: ['free', 'paid'],
      default: 'free',
    },
    ticketTiers: [ticketTierSchema],

    // STEP 4 — Settings
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
    refundPolicy: {
      type: String,
      enum: ['no_refund', 'partial_refund', 'full_refund'],
      default: 'no_refund',
    },

    // STEP 5 — Rules & Regulations
    rules: [ruleSchema],

    // STATUS
    status: {
      type: String,
      enum: ['draft', 'published', 'cancelled', 'completed'],
      default: 'draft',
    },

    // ATTENDEES
    attendees: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        ticketTier: String,
        joinedAt: { type: Date, default: Date.now },
      },
    ],

    isFeatured: { type: Boolean, default: false },
    tags: [String],
  },
  { timestamps: true }
)

// Add at the bottom of eventSchema, before mongoose.model()
eventSchema.index({ title: "text", description: "text", tags: "text" });
eventSchema.index({ organizer: 1, status: 1, startDate: 1, createdAt: -1 });
eventSchema.index({ organizer: 1, createdAt: -1 });
eventSchema.index({ status: 1, startDate: 1 });
eventSchema.index({ status: 1, eventType: 1, startDate: 1 });

const Event = mongoose.model('Event', eventSchema)
export default Event


// const mongoose = require("mongoose");

// // ─────────────────────────────────────────────────────────────
// // SUB-SCHEMA: Ticket Tier
// // Used when event type = "ticket"
// // e.g. VIP ($100, 50 seats), General ($31, 200 seats)
// // ─────────────────────────────────────────────────────────────
// const ticketTierSchema = new mongoose.Schema(
//   {
//     tierName: {
//       type: String,
//       required: [true, "Tier name is required"],
//       trim: true,
//       // e.g. "VIP Tickets", "General Tickets", "Early Bird"
//     },
//     price: {
//       type: Number,
//       required: [true, "Tier price is required"],
//       min: [0, "Price cannot be negative"],
//     },
//     totalQuantity: {
//       type: Number,
//       required: [true, "Total quantity is required"],
//       min: [1, "Quantity must be at least 1"],
//     },
//     sold: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//   },
//   { _id: true }
// );

// // Virtual: available seats for this tier
// ticketTierSchema.virtual("available").get(function () {
//   return this.totalQuantity - this.sold;
// });

// // ─────────────────────────────────────────────────────────────
// // MAIN SCHEMA: Event
// // ─────────────────────────────────────────────────────────────
// const eventSchema = new mongoose.Schema(
//   {
//     // ── Organizer reference ──────────────────────────────────
//     organizerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Organizer",
//       required: [true, "Organizer is required"],
//     },

//     // ── Core info ────────────────────────────────────────────
//     title: {
//       type: String,
//       required: [true, "Event title is required"],
//       trim: true,
//       maxlength: [120, "Title cannot exceed 120 characters"],
//     },

//     description: {
//       type: String,
//       required: [true, "Event description is required"],
//       maxlength: [3000, "Description cannot exceed 3000 characters"],
//     },

//     // ── Event type: online (virtual) or ticket (physical) ────
//     type: {
//       type: String,
//       required: [true, "Event type is required"],
//       enum: {
//         values: ["online", "ticket"],
//         message: "Type must be either 'online' or 'ticket'",
//       },
//     },

//     // ── Category ─────────────────────────────────────────────
//     category: {
//       type: String,
//       required: [true, "Category is required"],
//       enum: {
//         values: [
//           "webinar",
//           "conference",
//           "seminar",
//           "workshop",
//           "music",
//           "sports",
//           "tech",
//           "art",
//           "food",
//           "comedy",
//           "networking",
//           "other",
//         ],
//         message: "Invalid category",
//       },
//     },

//     // ── Date & Time ──────────────────────────────────────────
//     dateTime: {
//       type: Date,
//       required: [true, "Event date and time is required"],
//     },

//     endDateTime: {
//       type: Date,
//       // optional end time
//     },

//     // ── Online event specific ─────────────────────────────────
//     // Only used when type = "online"
//     streamUrl: {
//       type: String,
//       trim: true,
//       // Zoom / Google Meet / YouTube Live link
//     },

//     platform: {
//       type: String,
//       trim: true,
//       // e.g. "Zoom", "Google Meet", "YouTube", "Teams"
//     },

//     // ── Ticket event specific ─────────────────────────────────
//     // Only used when type = "ticket"
//     venue: {
//       type: String,
//       trim: true,
//       // e.g. "Moscone Center"
//     },

//     location: {
//       type: String,
//       trim: true,
//       // e.g. "San Francisco, CA"
//     },

//     ticketTiers: {
//       type: [ticketTierSchema],
//       default: [],
//       // Array of tier objects (VIP, General, etc.)
//     },

//     // ── Pricing ───────────────────────────────────────────────
//     // For online events: direct price (0 = Free)
//     // For ticket events: auto-computed as minimum tier price
//     price: {
//       type: Number,
//       default: 0,
//       min: [0, "Price cannot be negative"],
//     },

//     isFree: {
//       type: Boolean,
//       default: false,
//       // True when price === 0 → shows "Free" badge in UI
//     },

//     // ── Media ─────────────────────────────────────────────────
//     bannerImage: {
//       type: String,
//       trim: true,
//       // Cloudinary / S3 URL
//     },

//     // ── Attendees ─────────────────────────────────────────────
//     // Array of user IDs who registered / purchased tickets
//     // Used for attendee avatars (+2 display) on event cards
//     attendees: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//       },
//     ],

//     // ── Search & Discovery ────────────────────────────────────
//     tags: {
//       type: [String],
//       default: [],
//       // e.g. ["AI", "machine learning", "startup"]
//       // Used in text index for keyword search
//     },

//     // ── Visibility ────────────────────────────────────────────
//     isPublished: {
//       type: Boolean,
//       default: false,
//       // Organizer must explicitly publish
//       // Only published events are visible to users
//     },

//     isCancelled: {
//       type: Boolean,
//       default: false,
//     },

//     cancellationReason: {
//       type: String,
//       trim: true,
//     },
//   },
//   {
//     timestamps: true, // createdAt, updatedAt
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true },
//   }
// );

// // ─────────────────────────────────────────────────────────────
// // INDEXES
// // ─────────────────────────────────────────────────────────────

// // Text index for keyword search across title, description, tags
// // Powers: GET /api/user/events?search=machine+learning
// eventSchema.index({ title: "text", description: "text", tags: "text" });

// // Compound index for common list queries (type + date + published)
// eventSchema.index({ type: 1, dateTime: 1, isPublished: 1 });

// // Category filter index
// eventSchema.index({ category: 1, isPublished: 1 });

// // Organizer lookup index
// eventSchema.index({ organizerId: 1 });

// // ─────────────────────────────────────────────────────────────
// // VIRTUALS
// // ─────────────────────────────────────────────────────────────

// // Total available tickets across all tiers (for ticket events)
// eventSchema.virtual("totalAvailableTickets").get(function () {
//   if (this.type !== "ticket" || !this.ticketTiers.length) return null;
//   return this.ticketTiers.reduce((sum, tier) => {
//     return sum + (tier.totalQuantity - tier.sold);
//   }, 0);
// });

// // Total tickets sold across all tiers
// eventSchema.virtual("totalSold").get(function () {
//   if (this.type !== "ticket" || !this.ticketTiers.length) return null;
//   return this.ticketTiers.reduce((sum, tier) => sum + tier.sold, 0);
// });

// // Attendee count (for the "+2" UI display)
// eventSchema.virtual("attendeeCount").get(function () {
//   return this.attendees ? this.attendees.length : 0;
// });

// // ─────────────────────────────────────────────────────────────
// // PRE-SAVE MIDDLEWARE
// // ─────────────────────────────────────────────────────────────

// eventSchema.pre("save", function (next) {
//   // Auto-set isFree based on price
//   this.isFree = this.price === 0;

//   // For ticket events: auto-compute minimum tier price as base price
//   if (this.type === "ticket" && this.ticketTiers.length > 0) {
//     const minPrice = Math.min(...this.ticketTiers.map((t) => t.price));
//     this.price = minPrice;
//     this.isFree = minPrice === 0;
//   }

//   next();
// });

// // ─────────────────────────────────────────────────────────────
// // EXPORT
// // ─────────────────────────────────────────────────────────────
// module.exports = mongoose.model("Event", eventSchema);
