import mongoose from "mongoose";

const contactInquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    companyName: { type: String, trim: true, maxlength: 150, default: "" },
    service: { type: String, required: true, trim: true, maxlength: 100 },
    budget: { type: String, trim: true, maxlength: 100, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ["New", "Contacted", "In Progress", "Converted", "Closed"],
      default: "New",
      index: true,
    },
    internalNotes: [
      {
        text: { type: String, required: true, trim: true, maxlength: 2000 },
        createdBy: { type: String, required: true, maxlength: 254 },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

contactInquirySchema.index({ createdAt: -1 });
contactInquirySchema.index({ email: 1, createdAt: -1 });

export default mongoose.model("ContactInquiry", contactInquirySchema);
