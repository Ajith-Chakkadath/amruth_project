import mongoose from 'mongoose';

const refundSchema = new mongoose.Schema(
  {
    eventId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Event',
      required: true,
    },
    userId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
    },
    registrationId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Registration',
      required: true,
    },
    paymentId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Payment',
      required: true,
    },
    organizerId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
    },
    amount      : { type: Number, required: true },
    reason      : { type: String, default: null },

    // "pending" shows Approve/Reject on Refund tab
    status: {
      type   : String,
      enum   : ['pending', 'approved', 'rejected', 'processed'],
      default: 'pending',
    },

    reviewedBy  : { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', default: null },
    reviewedAt  : { type: Date, default: null },
    rejectReason: { type: String, default: null },

    razorpayRefundId: { type: String, default: null },
    processedAt      : { type: Date, default: null },
  },
  { timestamps: true }
);

const Refund = mongoose.model('Refund', refundSchema);
export default Refund;
