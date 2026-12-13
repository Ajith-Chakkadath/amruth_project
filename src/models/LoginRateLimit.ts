import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const loginRateLimitSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    failures: { type: Number, required: true, default: 0 },
    blockedUntil: { type: Date, default: null },
    lastFailedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true },
);

loginRateLimitSchema.index({ lastFailedAt: 1 }, { expireAfterSeconds: 24 * 60 * 60 });

export type LoginRateLimitDoc = InferSchemaType<typeof loginRateLimitSchema> & {
  _id: mongoose.Types.ObjectId;
};

const LoginRateLimit: Model<LoginRateLimitDoc> =
  mongoose.models.LoginRateLimit ??
  mongoose.model<LoginRateLimitDoc>("LoginRateLimit", loginRateLimitSchema);

export default LoginRateLimit;
