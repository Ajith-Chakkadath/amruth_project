import mongoose from 'mongoose';

const invoiceCounterSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    sequence: { type: Number, default: 0 },
  },
  { collection: 'counters' }
);

const InvoiceCounter =
  mongoose.models.InvoiceCounter ||
  mongoose.model('InvoiceCounter', invoiceCounterSchema);

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, unique: true, required: true },

    registrationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Registration',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organizer',
      required: true,
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
      default: null,
    },

    issuedDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },

    items: [
      {
        description: { type: String, required: true },
        quantity: { type: Number, default: 1 },
        unitPrice: { type: Number, required: true },
        amount: { type: Number, required: true },
      },
    ],

    totalAmount: { type: Number, required: true },

    paymentMethod: { type: String, default: null },
    accountHolderName: { type: String, default: null },
    accountCode: { type: String, default: null },

    ticketTier: { type: String, default: 'General' },
    ticketCode: { type: String, default: null },

    pdfUrl: { type: String, default: null },

    status: {
      type: String,
      enum: ['draft', 'issued', 'paid', 'cancelled'],
      default: 'issued',
    },
  },
  { timestamps: true }
);

// ✅ FIXED middleware (NO next)
invoiceSchema.pre('validate', async function () {
  if (!this.invoiceNumber) {
    const counter = await InvoiceCounter.findOneAndUpdate(
      { _id: 'invoiceNumber' },
      { $inc: { sequence: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    const padded = String(counter.sequence).padStart(4, '0');
    const rand = Math.floor(100 + Math.random() * 900);

    this.invoiceNumber = `Meet${padded}-W${rand}`;
  }
});

const Invoice = mongoose.model('Invoice', invoiceSchema);
export default Invoice;
