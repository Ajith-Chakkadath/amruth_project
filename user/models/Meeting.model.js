import mongoose from 'mongoose';

// Drives the Meeting screen — title "Startup pitch Night", timer 07:32,
// participant grid (You, Leslie Alexander, Courtney Henry etc.)
const meetingSchema = new mongoose.Schema(
  {
    eventId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Event',
      required: true,
    },
    organizerId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
    },

    title      : { type: String, required: true },  // "Startup pitch Night"
    meetingLink: { type: String, default: null },
    roomId     : { type: String, unique: true, sparse: true },

    status: {
      type   : String,
      enum   : ['scheduled', 'live', 'ended'],
      default: 'scheduled',
    },

    startedAt: { type: Date, default: null },
    endedAt  : { type: Date, default: null },
    duration : { type: Number, default: 0 }, // seconds

    // Participant grid on meeting screen
    participants: [
      {
        userId      : { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        name        : { type: String },
        profileImage: { type: String, default: null },
        joinedAt    : { type: Date, default: Date.now },
        leftAt      : { type: Date, default: null },
        isMuted     : { type: Boolean, default: false },
        isVideoOff  : { type: Boolean, default: false },
        isHost      : { type: Boolean, default: false },
      },
    ],

    isRecorded  : { type: Boolean, default: false },
    recordingUrl: { type: String, default: null },
  },
  { timestamps: true }
);

const Meeting = mongoose.model('Meeting', meetingSchema);
export default Meeting;
