// import cron from 'node-cron'
// import Event from '../organizer/models/Event.model.js'
// import Registration from '../user/models/Registration.model.js'
// import Notification from '../user/models/Notification.model.js'

// // Runs every 1 minute (for testing)
// cron.schedule('0 9 * * *', async () => {
//   console.log('⏰ Cron running...')

//   const now = new Date()
//   const tomorrow = new Date()
//   tomorrow.setDate(now.getDate() + 1)

//   // Find events happening tomorrow
//   const events = await Event.find({
//     status: 'published',
//     startDate: {
//       $gte: new Date(tomorrow.setHours(0, 0, 0, 0)),
//       $lt: new Date(tomorrow.setHours(23, 59, 59, 999)),
//     },
//   })

//   console.log('Events found:', events.length)

//   for (const event of events) {
//     const registrations = await Registration.find({ eventId: event._id })

//     for (const reg of registrations) {
//       // Prevent duplicate reminders
//       const exists = await Notification.findOne({
//         userId: reg.userId,
//         refId: event._id,
//         type: 'event_reminder',
//       })

//       if (exists) continue

//       // ✅ THIS IS YOUR CODE (correct place)
//       await Notification.create({
//         userId: reg.userId,
//         type: 'event_reminder',
//         title: 'Event Reminder',
//         body: `${event.title} starts tomorrow at ${event.startTime}`,
//         refId: event._id,
//         refType: 'Event',
//       })

//       console.log('Reminder sent to:', reg.userId)
//     }
//   }
// })

// import cron from 'node-cron'
// import Event from '../organizer/models/Event.model.js'
// import Registration from '../user/models/Registration.model.js'
// import Notification from '../user/models/Notification.model.js'
// import OrganizerNotification from "../organizer/models/Notification.model.js";
// // Runs every day at 9 AM IST
// cron.schedule('0 9 * * *', async () => {
//   try {
//     console.log('⏰ Cron running...')

//     const now = new Date()

//     // Create separate date objects (NO mutation bug)
//     const tomorrow = new Date()
//     tomorrow.setDate(now.getDate() + 1)

//     const startOfTomorrow = new Date(tomorrow)
//     startOfTomorrow.setHours(0, 0, 0, 0)

//     const endOfTomorrow = new Date(tomorrow)
//     endOfTomorrow.setHours(23, 59, 59, 999)

//     // Fetch events happening tomorrow
//     const events = await Event.find({
//       status: 'published',
//       startDate: {
//         $gte: startOfTomorrow,
//         $lt: endOfTomorrow,
//       },
//     }).select('_id title startTime')

//     console.log('Events found:', events.length)

//     if (!events.length) return

//     const eventIds = events.map(e => e._id)

//     // Fetch all registrations in one query (OPTIMIZED)
//     const registrations = await Registration.find({
//       eventId: { $in: eventIds },
//     }).select('userId eventId')

//     if (!registrations.length) return

//     // Prepare notifications
//     const notifications = registrations.map(reg => {
//       const event = events.find(e => e._id.toString() === reg.eventId.toString())

//       return {
//         userId: reg.userId,
//         type: 'event_reminder',
//         title: 'Event Reminder',
//         body: `${event.title} starts tomorrow at ${event.startTime}`,
//         refId: event._id,
//         refType: 'Event',
//         createdAt: new Date(),
//       }
//     })

//     // Insert in bulk (FASTER)
//     try {
//       await Notification.insertMany(notifications, { ordered: false })
//       console.log('✅ Notifications sent:', notifications.length)
//     } catch (err) {
//       // Ignore duplicate errors (because of unique index)
//       if (err.code === 11000) {
//         console.log('⚠️ Some duplicate notifications skipped')
//       } else {
//         throw err
//       }
//     }

//   } catch (err) {
//     console.error('❌ Cron error:', err)
//   }
// }, {
//   timezone: 'Asia/Kolkata', // IMPORTANT
// })

import cron from 'node-cron';
import Event from '../organizer/models/Event.model.js';
import Registration from '../user/models/Registration.model.js';
import Notification from '../user/models/Notification.model.js';
import OrganizerNotification from '../organizer/models/Notification.model.js';

// Runs every day at 9 AM IST
cron.schedule('0 9 * * *', async () => {
  try {
    console.log('⏰ Cron running...');

    const now = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(now.getDate() + 1);

    const startOfTomorrow = new Date(tomorrow);
    startOfTomorrow.setHours(0, 0, 0, 0);

    const endOfTomorrow = new Date(tomorrow);
    endOfTomorrow.setHours(23, 59, 59, 999);

    // ✅ Fetch events
    const events = await Event.find({
      status: 'published',
      startDate: {
        $gte: startOfTomorrow,
        $lt: endOfTomorrow,
      },
    }).select('_id title startTime organizer');

    if (!events.length) return;

    const eventIds = events.map(e => e._id);

    // ============================
    // ✅ USER NOTIFICATIONS
    // ============================
    const registrations = await Registration.find({
      eventId: { $in: eventIds },
    }).select('userId eventId');

    const userIds = registrations.map(reg => reg.userId);
    const existingUserReminders = await Notification.find({
      userId: { $in: userIds },
      refId: { $in: eventIds },
      type: 'event_reminder',
    }).select('userId refId').lean();
    const existingUserReminderKeys = new Set(
      existingUserReminders.map(notification =>
        `${notification.userId.toString()}:${notification.refId.toString()}`
      )
    );
    const eventById = new Map(events.map(event => [event._id.toString(), event]));
    const userReminderDocs = registrations.flatMap(reg => {
      const event = eventById.get(reg.eventId.toString());
      const key = `${reg.userId.toString()}:${event._id.toString()}`;

      if (existingUserReminderKeys.has(key)) return [];
      existingUserReminderKeys.add(key);

      return [{
        userId: reg.userId,
        type: 'event_reminder',
        title: 'Event Reminder',
        body: `${event.title} starts tomorrow at ${event.startTime}`,
        refId: event._id,
        refType: 'Event',
      }];
    });

    if (userReminderDocs.length > 0) {
      await Notification.insertMany(userReminderDocs);
    }

    console.log('✅ User reminders done');

    // ============================
    // ✅ ORGANIZER NOTIFICATIONS
    // ============================
    const organizerIds = events.map(event => event.organizer);
    const existingOrganizerReminders = await OrganizerNotification.find({
      organizerId: { $in: organizerIds },
      refId: { $in: eventIds },
      type: 'event_reminder',
    }).select('organizerId refId').lean();
    const existingOrganizerReminderKeys = new Set(
      existingOrganizerReminders.map(notification =>
        `${notification.organizerId.toString()}:${notification.refId.toString()}`
      )
    );
    const organizerReminderDocs = events.flatMap(event => {
      const key = `${event.organizer.toString()}:${event._id.toString()}`;

      if (existingOrganizerReminderKeys.has(key)) return [];
      existingOrganizerReminderKeys.add(key);

      return [{
        organizerId: event.organizer,
        type: 'event_reminder',
        title: 'Event Reminder',
        body: `Your event "${event.title}" starts tomorrow at ${event.startTime}`,
        refId: event._id,
        refType: 'Event',
        isRead: false,
      }];
    });

    if (organizerReminderDocs.length > 0) {
      await OrganizerNotification.insertMany(organizerReminderDocs);
    }

    console.log('✅ Organizer reminders done');

  } catch (err) {
    console.error('❌ Cron error:', err);
  }
}, {
  timezone: 'Asia/Kolkata',
});
