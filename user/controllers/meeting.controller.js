// const Meeting      = require('../../user/models/Meeting.model.js');
// const Event        = require('../../organizer/models/Event.model.js');
// const Registration = require('../../user/models/Registration.model.js');

// // ─────────────────────────────────────────────────────────────
// // HELPER: format meeting for mobile screen
// // Title "Startup pitch Night", timer from startedAt,
// // participant grid
// // ─────────────────────────────────────────────────────────────
// const formatMeeting = (meeting) => ({
//   id        : meeting._id,
//   title     : meeting.title,         // "Startup pitch Night"
//   roomId    : meeting.roomId,
//   meetingLink: meeting.meetingLink  || null,
//   status    : meeting.status,        // "live"
//   startedAt : meeting.startedAt,    // frontend calculates timer from this
//   duration  : meeting.duration || 0,

//   // Participant grid on meeting screen
//   // "You", "Leslie Alexander", "Courtney Henry" etc.
//   participants: (meeting.participants || [])
//     .filter((p) => !p.leftAt)
//     .map((p) => ({
//       userId      : p.userId,
//       name        : p.name,
//       profileImage: p.profileImage || null,
//       isMuted     : p.isMuted,
//       isVideoOff  : p.isVideoOff,
//       isHost      : p.isHost,
//       joinedAt    : p.joinedAt,
//     })),

//   totalParticipants: (meeting.participants || []).filter((p) => !p.leftAt).length,
// });

// // ═════════════════════════════════════════════════════════════
// // 1. START MEETING (Organizer)
// //    Screen: "Meeting" button on Overview screen → starts meeting
// //
// //    POST /api/organizer/events/:eventId/meeting/start
// // ═════════════════════════════════════════════════════════════
// const startMeeting = async (req, res) => {
//   try {
//     const organizerId = req.organizer.id;
//     const { eventId } = req.params;

//     console.log('[MEETING] Starting', { eventId, organizerId });

//     const event = await Event.findOne({ _id: eventId, organizer: organizerId });
//     if (!event) {
//       return res.status(404).json({ success: false, message: 'Event not found' });
//     }

//     if (event.eventType !== 'online') {
//       return res.status(400).json({
//         success: false,
//         message: 'Meeting is only available for online events',
//       });
//     }

//     // Return existing live meeting if already started
//     const existing = await Meeting.findOne({
//       eventId,
//       status: { $in: ['scheduled', 'live'] },
//     });

//     if (existing) {
//       console.log('[MEETING] Already active', { meetingId: existing._id });
//       return res.status(200).json({
//         success: true,
//         message: 'Meeting already active',
//         data   : formatMeeting(existing),
//       });
//     }

//     const roomId = `meetnex-${eventId}-${Date.now()}`;

//     const meeting = await Meeting.create({
//       eventId,
//       organizerId,
//       title      : event.title,
//       meetingLink: event.meetingLink || null,
//       roomId,
//       status     : 'live',
//       startedAt  : new Date(),
//       participants: [
//         {
//           userId : organizerId,
//           name   : 'Host',
//           isHost : true,
//           joinedAt: new Date(),
//         },
//       ],
//     });

//     console.log('[MEETING] Started', { meetingId: meeting._id, roomId });

//     return res.status(201).json({
//       success: true,
//       message: 'Meeting started',
//       data   : formatMeeting(meeting),
//     });
//   } catch (error) {
//     console.error('[MEETING] Error starting', { error: error.message });
//     return res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// };

// // ═════════════════════════════════════════════════════════════
// // 2. JOIN MEETING (User/Attendee)
// //    Screen: User joins meeting — appears in participant grid
// //
// //    POST /api/user/events/:eventId/meeting/join
// // ═════════════════════════════════════════════════════════════
// const joinMeeting = async (req, res) => {
//   try {
//     const userId      = req.user.id;
//     const { eventId } = req.params;

//     console.log('[MEETING] User joining', { eventId, userId });

//     // Must be registered
//     const registration = await Registration.findOne({
//       eventId,
//       userId,
//       status: 'confirmed',
//     }).populate('userId', 'name profileImage');

//     if (!registration) {
//       return res.status(403).json({
//         success: false,
//         message: 'You must be registered for this event to join the meeting',
//       });
//     }

//     const meeting = await Meeting.findOne({ eventId, status: 'live' });
//     if (!meeting) {
//       return res.status(404).json({
//         success: false,
//         message: 'Meeting has not started yet. Please wait for the organizer.',
//       });
//     }

//     // Add if not already in
//     const alreadyIn = meeting.participants.find(
//       (p) => p.userId?.toString() === userId
//     );

//     if (!alreadyIn) {
//       meeting.participants.push({
//         userId      : userId,
//         name        : registration.userId?.name || registration.name,
//         profileImage: registration.userId?.profileImage || null,
//         isHost      : false,
//         joinedAt    : new Date(),
//       });
//       await meeting.save();
//     }

//     console.log('[MEETING] User joined', {
//       userId,
//       participants: meeting.participants.filter((p) => !p.leftAt).length,
//     });

//     return res.status(200).json({
//       success: true,
//       message: 'Joined meeting',
//       data   : formatMeeting(meeting),
//     });
//   } catch (error) {
//     console.error('[MEETING] Error joining', { error: error.message });
//     return res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// };

// // ═════════════════════════════════════════════════════════════
// // 3. GET MEETING STATUS
// //    Screen: Meeting screen — live data, participants, timer
// //
// //    GET /api/user/events/:eventId/meeting
// //    GET /api/organizer/events/:eventId/meeting
// // ═════════════════════════════════════════════════════════════
// const getMeeting = async (req, res) => {
//   try {
//     const { eventId } = req.params;

//     const meeting = await Meeting.findOne({
//       eventId,
//       status: { $in: ['scheduled', 'live'] },
//     }).lean();

//     if (!meeting) {
//       return res.status(404).json({ success: false, message: 'No active meeting found' });
//     }

//     return res.status(200).json({
//       success: true,
//       data   : formatMeeting(meeting),
//     });
//   } catch (error) {
//     console.error('[MEETING] Error fetching', { error: error.message });
//     return res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// };

// // ═════════════════════════════════════════════════════════════
// // 4. LEAVE MEETING (User)
// //    Screen: Red end-call button tapped by user
// //
// //    POST /api/user/events/:eventId/meeting/leave
// // ═════════════════════════════════════════════════════════════
// const leaveMeeting = async (req, res) => {
//   try {
//     const userId      = req.user.id;
//     const { eventId } = req.params;

//     const meeting = await Meeting.findOne({ eventId, status: 'live' });
//     if (!meeting) {
//       return res.status(404).json({ success: false, message: 'Meeting not found' });
//     }

//     const participant = meeting.participants.find(
//       (p) => p.userId?.toString() === userId
//     );
//     if (participant) {
//       participant.leftAt = new Date();
//       await meeting.save();
//     }

//     console.log('[MEETING] User left', { userId });

//     return res.status(200).json({ success: true, message: 'Left meeting' });
//   } catch (error) {
//     console.error('[MEETING] Error leaving', { error: error.message });
//     return res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// };

// // ═════════════════════════════════════════════════════════════
// // 5. END MEETING (Organizer)
// //    Screen: Host ends meeting for all participants
// //
// //    POST /api/organizer/events/:eventId/meeting/end
// // ═════════════════════════════════════════════════════════════
// const endMeeting = async (req, res) => {
//   try {
//     const organizerId = req.organizer.id;
//     const { eventId } = req.params;

//     const meeting = await Meeting.findOne({ eventId, organizerId, status: 'live' });
//     if (!meeting) {
//       return res.status(404).json({ success: false, message: 'Active meeting not found' });
//     }

//     const now      = new Date();
//     const duration = Math.round((now - meeting.startedAt) / 1000);

//     meeting.status   = 'ended';
//     meeting.endedAt  = now;
//     meeting.duration = duration;
//     await meeting.save();

//     console.log('[MEETING] Ended', { duration: `${Math.round(duration / 60)} min` });

//     return res.status(200).json({
//       success: true,
//       message: 'Meeting ended',
//       data   : {
//         duration   : duration,
//         durationMin: Math.round(duration / 60),
//         endedAt    : now,
//       },
//     });
//   } catch (error) {
//     console.error('[MEETING] Error ending', { error: error.message });
//     return res.status(500).json({ success: false, message: 'Server error', error: error.message });
//   }
// };

// module.exports = {
//   startMeeting,
//   joinMeeting,
//   getMeeting,
//   leaveMeeting,
//   endMeeting,
// };

import Meeting from "../../user/models/Meeting.model.js";
import Event from "../../organizer/models/Event.model.js";
import Registration from "../../user/models/Registration.model.js";

import {
  createVideoSDKRoom,
  generateVideoSDKToken,
} from "../../user/helper/videosdk.helper.js";

// ─────────────────────────────────────────────────────────────
// FORMAT RESPONSE
// ─────────────────────────────────────────────────────────────
const formatMeeting = (meeting) => ({
  id: meeting._id,
  title: meeting.title,
  roomId: meeting.roomId,
  status: meeting.status,
  startedAt: meeting.startedAt,
  duration: meeting.duration || 0,

  participants: (meeting.participants || [])
    .filter((p) => !p.leftAt)
    .map((p) => ({
      userId: p.userId,
      name: p.name,
      profileImage: p.profileImage || null,
      isMuted: p.isMuted,
      isVideoOff: p.isVideoOff,
      isHost: p.isHost,
      joinedAt: p.joinedAt,
    })),

  totalParticipants: (meeting.participants || []).filter((p) => !p.leftAt)
    .length,
});

// ═════════════════════════════════════════════════════════════
// 1. START MEETING (Organizer)
// ═════════════════════════════════════════════════════════════
export const startMeeting = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;

    const event = await Event.findOne({ _id: eventId, organizer: organizerId });

    if (!event) {
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    }

    if (event.eventType !== "online") {
      return res.status(400).json({
        success: false,
        message: "Only online events support meetings",
      });
    }

    // Already active
    const existing = await Meeting.findOne({
      eventId,
      status: { $in: ["scheduled", "live"] },
    });

    if (existing) {
      const token = generateVideoSDKToken(organizerId, true);

      return res.status(200).json({
        success: true,
        message: "Meeting already active",
        data: {
          ...formatMeeting(existing),
          token,
        },
      });
    }

    // 🔥 Create VideoSDK room
    const room = await createVideoSDKRoom();

    const meeting = await Meeting.create({
      eventId,
      organizerId,
      title: event.title,
      roomId: room.roomId,
      status: "live",
      startedAt: new Date(),
      participants: [
        {
          userId: organizerId,
          name: "Host",
          isHost: true,
          joinedAt: new Date(),
        },
      ],
    });

    const token = generateVideoSDKToken(organizerId, true);

    return res.status(201).json({
      success: true,
      message: "Meeting started",
      data: {
        ...formatMeeting(meeting),
        token,
      },
    });
  } catch (error) {
    console.error("[START MEETING ERROR]", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 2. JOIN MEETING (User)
// ═════════════════════════════════════════════════════════════
// export const joinMeeting = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { eventId } = req.params;

//     const registration = await Registration.findOne({
//       eventId,
//       userId,
//       paymentStatus: "completed",
//     }).populate('userId', 'name profileImage');

//     if (!registration) {
//       return res.status(403).json({
//         success: false,
//         message: 'You must register to join this meeting',
//       });
//     }

//     const meeting = await Meeting.findOne({ eventId, status: 'live' });

//     if (!meeting) {
//       return res.status(404).json({
//         success: false,
//         message: 'Meeting not started yet',
//       });
//     }

//     const alreadyIn = meeting.participants.find(
//       (p) => p.userId?.toString() === userId
//     );

//     if (!alreadyIn) {
//       meeting.participants.push({
//         userId,
//         name        : registration.userId?.name || 'User',
//         profileImage: registration.userId?.profileImage || null,
//         isHost      : false,
//         joinedAt    : new Date(),
//       });

//       await meeting.save();
//     }

//     const token = generateVideoSDKToken(userId, false);

//     return res.status(200).json({
//       success: true,
//       message: 'Joined meeting',
//       data: {
//         ...formatMeeting(meeting),
//         token,
//       },
//     });

//   } catch (error) {
//     console.error('[JOIN MEETING ERROR]', error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };

export const joinMeeting = async (req, res) => {
  try {
    const userId = req.user.id;
    const { eventId } = req.params;

    const registration = await Registration.findOne({
      eventId,
      userId,
      paymentStatus: "completed",
    }).populate("userId", "name profileImage");

    if (!registration) {
      return res.status(403).json({
        success: false,
        message: "Not registered for this event",
      });
    }

    const meeting = await Meeting.findOne({ eventId });

    if (!meeting || meeting.status !== "live") {
      return res.status(400).json({
        success: false,
        message: "Meeting not live yet",
      });
    }

    // prevent duplicate participants
    const alreadyIn = meeting.participants.some(
      (p) => p.userId.toString() === userId,
    );

    if (!alreadyIn) {
      meeting.participants.push({
        userId,
        name: registration.userId.name,
        profileImage: registration.userId.profileImage,
        joinedAt: new Date(),
      });

      await meeting.save();

      await Registration.updateOne(
        {
          eventId,
          userId,
          paymentStatus: { $in: ["completed", "not_required"] },
        },
        {
          attendanceStatus: "attended",
        },
      );
    }

    // 🔥 ONLY CHANGE: single token generation (no role logic)
    const token = generateVideoSDKToken();

    return res.status(200).json({
      success: true,
      data: {
        ...formatMeeting(meeting),
        token,
        roomId: meeting.roomId,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 3. GET MEETING
// ═════════════════════════════════════════════════════════════
export const getMeeting = async (req, res) => {
  try {
    const { eventId } = req.params;

    const meeting = await Meeting.findOne({
      eventId,
      status: { $in: ["scheduled", "live"] },
    });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "No active meeting found",
      });
    }

    return res.status(200).json({
      success: true,
      data: formatMeeting(meeting),
    });
  } catch (error) {
    console.error("[GET MEETING ERROR]", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 4. LEAVE MEETING
// ═════════════════════════════════════════════════════════════
export const leaveMeeting = async (req, res) => {
  try {
    const userId = req.user.id;
    const { eventId } = req.params;

    const meeting = await Meeting.findOne({ eventId, status: "live" });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Meeting not found",
      });
    }

    const participant = meeting.participants.find(
      (p) => p.userId?.toString() === userId,
    );

    if (participant) {
      participant.leftAt = new Date();
      await meeting.save();
    }

    return res.status(200).json({
      success: true,
      message: "Left meeting",
    });
  } catch (error) {
    console.error("[LEAVE MEETING ERROR]", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ═════════════════════════════════════════════════════════════
// 5. END MEETING (Organizer)
// ═════════════════════════════════════════════════════════════
export const endMeeting = async (req, res) => {
  try {
    const organizerId = req.organizer.id;
    const { eventId } = req.params;

    const meeting = await Meeting.findOne({
      eventId,
      organizerId,
      status: "live",
    });

    if (!meeting) {
      return res.status(404).json({
        success: false,
        message: "Active meeting not found",
      });
    }

    const now = new Date();

    meeting.status = "ended";
    meeting.endedAt = now;
    meeting.duration = Math.round((now - meeting.startedAt) / 1000);

    await meeting.save();

    return res.status(200).json({
      success: true,
      message: "Meeting ended",
      data: {
        duration: meeting.duration,
        durationMin: Math.round(meeting.duration / 60),
        endedAt: now,
      },
    });
  } catch (error) {
    console.error("[END MEETING ERROR]", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
