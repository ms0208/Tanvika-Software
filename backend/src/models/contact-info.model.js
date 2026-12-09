import mongoose from "mongoose";

const contactInfoSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    email: { type: String, trim: true, lowercase: true, maxlength: 254, default: "" },
    phone: { type: String, trim: true, maxlength: 30, default: "" },
    address: { type: String, trim: true, maxlength: 1000, default: "" },
    socialLinks: { type: mongoose.Schema.Types.Mixed, default: {} },
    businessHours: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("ContactInfo", contactInfoSchema);
