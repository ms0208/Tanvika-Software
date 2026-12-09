import mongoose from "mongoose";

const industrySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, lowercase: true, trim: true, maxlength: 160, unique: true },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    imageUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export default mongoose.model("Industry", industrySchema);
