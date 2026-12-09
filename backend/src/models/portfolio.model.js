import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, lowercase: true, trim: true, maxlength: 190, unique: true },
    description: { type: String, required: true, trim: true, maxlength: 5000 },
    category: { type: String, required: true, trim: true, maxlength: 100 },
    technologies: { type: [String], default: [] },
    imageUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    projectUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    featured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export default mongoose.model("Portfolio", portfolioSchema);
