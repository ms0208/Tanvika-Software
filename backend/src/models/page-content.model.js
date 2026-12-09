import mongoose from "mongoose";

const pageContentSchema = new mongoose.Schema(
  {
    page: { type: String, required: true, enum: ["home", "about"], unique: true },
    content: { type: mongoose.Schema.Types.Mixed, required: true, default: {} },
  },
  { timestamps: true },
);

export default mongoose.model("PageContent", pageContentSchema);
