import Review from "../models/Review.model.js";
import Event from "../../organizer/models/Event.model.js";

export const getMyEventReviews = async (req, res) => {
  try {
    const organizerId = req.organizer.id;

    // Get all events of this organizer
    const events = await Event.find({ organizer: organizerId }).select("_id");

    const eventIds = events.map(e => e._id);

    // console.log("Organizer ID:", organizerId);
    // console.log("Events:", events);
    // console.log("Event IDs:", eventIds);

    // Get reviews
    const reviews = await Review.find({ event: { $in: eventIds } })
      .populate("user", "name profileImage")
      .populate("event", "title startDate")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });

  } catch (error) {
    console.error("[GET_MY_EVENT_REVIEWS ERROR]", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error",
    });
  }
};