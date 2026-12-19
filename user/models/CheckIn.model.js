import mongoose from 'mongoose';

const checkInSchema = new mongoose.Schema(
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
    organizerId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
    },
    isCheckedIn : { type: Boolean, default: false },
    checkedInAt : { type: Date, default: null },
    checkedInBy : { type: mongoose.Schema.Types.ObjectId, ref: 'Organizer', default: null },
  },
  { timestamps: true }
);

// One check-in record per attendee per event
checkInSchema.index({ eventId: 1, userId: 1 }, { unique: true });

const CheckIn =
  mongoose.models.CheckIn || mongoose.model('CheckIn', checkInSchema);
  
export default CheckIn;