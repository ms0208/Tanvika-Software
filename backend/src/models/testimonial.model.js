import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    designation: { type: String, trim: true, maxlength: 150, default: "" },
    company: { type: String, trim: true, maxlength: 150, default: "" },
    quote: { type: String, required: true, trim: true, maxlength: 3000 },
    imageUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export default mongoose.model("Testimonial", testimonialSchema);
