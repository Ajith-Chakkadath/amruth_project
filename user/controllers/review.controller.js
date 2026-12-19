import Review from "../../organizer/models/Review.model.js";
import Registration from "../models/Registration.model.js";
import Event from "../../organizer/models/Event.model.js";

export const submitFeedback = async (req, res) => {
  try {
    const userId = req.user.id;
    const { eventId, rating, comment } = req.body;

    // 🔒 1. BASIC VALIDATION
    if (!eventId) {
      return res.status(400).json({
        success: false,
        message: "Event ID is required",
      });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // 🔍 2. FETCH EVENT
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // 🔥 3. CHECK REGISTRATION + PAYMENT
    const registration = await Registration.findOne({
      userId,
      eventId,
      paymentStatus: "completed",
    });

    if (!registration) {
      return res.status(403).json({
        success: false,
        message: "You must complete payment before giving feedback",
      });
    }

    // 🔥 4. CHECK EVENT HAS ENDED
    const eventDateTime = new Date(
      `${event.startDate}T${event.startTime}`
    );

    if (new Date() < eventDateTime) {
      return res.status(403).json({
        success: false,
        message: "Feedback allowed only after event ends",
      });
    }

    // 🔥 5. OPTIONAL (BEST PRACTICE): CHECK ATTENDANCE
    // Only works if you added `attended` field in Registration
    if (registration.attended !== undefined && !registration.attended) {
      return res.status(403).json({
        success: false,
        message: "You can review only after attending the event",
      });
    }

    // 🚫 6. PREVENT DUPLICATE REVIEW
    const existingReview = await Review.findOne({
      user: userId,
      event: eventId,
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already submitted feedback",
      });
    }

    // ✨ 7. CREATE REVIEW
    const review = await Review.create({
      organizer: event.organizer,
      event: eventId,
      user: userId,
      rating,
      comment,
    });

    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      data: review,
    });

  } catch (error) {
    console.error("[SUBMIT_FEEDBACK ERROR]", error);

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate feedback not allowed",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Server error",
    });
  }
};