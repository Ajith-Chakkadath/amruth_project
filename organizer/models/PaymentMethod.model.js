import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// PaymentMethod — Organizer's bank account for receiving payments
// Screen: Event Payment History → Payment Method card
//         Add Method → Account Number, Holder Name, IFSC
// ─────────────────────────────────────────────────────────────
const paymentMethodSchema = new mongoose.Schema(
  {
    organizer: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
      index   : true,
    },

    type         : { type: String, default: 'Bank Account' },  // Bank Account | UPI

    // Bank details (shown masked as ****9887 in UI)
    accountNumber: { type: String, required: true },
    holderName   : { type: String, required: true, trim: true },
    ifsc         : { type: String, required: true, trim: true, uppercase: true },

    isDefault    : { type: Boolean, default: false },
    isActive     : { type: Boolean, default: true  },
  },
  { timestamps: true }
)

paymentMethodSchema.index({ organizer: 1, isActive: 1 })

const PaymentMethod = mongoose.model('PaymentMethod', paymentMethodSchema)
export default PaymentMethod