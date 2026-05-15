import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
      maxlength: 30,
    },
    service: {
      type: String,
      required: [true, "Service is required"],
      enum: [
        "Express Repair",
        "Panel Beating",
        "Spray Painting",
        "Insurance Claim",
        "Towing",
        "Genuine Parts",
        "Other",
      ],
    },
    location: {
      type: String,
      enum: ["Moorabbin", "Truganina"],
      required: [true, "Please choose a location"],
    },
    vehicle: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    preferredDate: {
      type: Date,
      required: [true, "Preferred date is required"],
    },
    message: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    source: {
      type: String,
      default: "website",
    },
  },
  { timestamps: true }
);

appointmentSchema.index({ createdAt: -1 });
appointmentSchema.index({ preferredDate: 1 });

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
