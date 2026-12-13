import mongoose, { Schema, type Model, type InferSchemaType } from "mongoose";

const appointmentLeadSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    duration: { type: String, trim: true },
    price: { type: String, trim: true },
    appointmentDate: { type: String, required: true, trim: true },
    appointmentTime: { type: String, required: true, trim: true },
    reason: { type: String, trim: true },
  },
  { timestamps: true },
);

appointmentLeadSchema.index({ createdAt: -1 });
appointmentLeadSchema.index({ email: 1 });

export type AppointmentLeadDoc = InferSchemaType<typeof appointmentLeadSchema> & {
  _id: mongoose.Types.ObjectId;
};

const AppointmentLead: Model<AppointmentLeadDoc> =
  mongoose.models.AppointmentLead ??
  mongoose.model<AppointmentLeadDoc>("AppointmentLead", appointmentLeadSchema);

export default AppointmentLead;
