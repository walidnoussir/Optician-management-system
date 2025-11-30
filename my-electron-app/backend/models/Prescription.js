import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    rightEyeSphere: {
      type: Number,
      required: true,
    },
    rightEyeCylinder: {
      type: Number,
      default: 0,
    },
    rightEyeAxis: {
      type: Number,
      default: 0,
      min: 0,
      max: 180,
    },
    leftEyeSphere: {
      type: Number,
      required: true,
    },
    leftEyeCylinder: {
      type: Number,
      default: 0,
    },
    leftEyeAxis: {
      type: Number,
      default: 0,
      min: 0,
      max: 180,
    },
    pupillaryDistance: {
      type: Number,
      required: true,
    },
    doctorName: {
      type: String,
      required: true,
      trim: true,
    },
    dateIssued: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Prescription", prescriptionSchema);
