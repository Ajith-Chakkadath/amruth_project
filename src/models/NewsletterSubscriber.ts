import mongoose, { Schema, type Model, type InferSchemaType } from "mongoose";

const newsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    source: { type: String, trim: true, default: "about" },
  },
  { timestamps: true },
);

newsletterSubscriberSchema.index({ createdAt: -1 });

export type NewsletterSubscriberDoc = InferSchemaType<typeof newsletterSubscriberSchema> & {
  _id: mongoose.Types.ObjectId;
};

const NewsletterSubscriber: Model<NewsletterSubscriberDoc> =
  mongoose.models.NewsletterSubscriber ??
  mongoose.model<NewsletterSubscriberDoc>("NewsletterSubscriber", newsletterSubscriberSchema);

export default NewsletterSubscriber;
