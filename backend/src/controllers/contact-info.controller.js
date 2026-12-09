import ContactInfo from "../models/contact-info.model.js";
import { validateContactInformation } from "../validators/content.validators.js";

export async function getContactInformation(_request, response) {
  const contactInfo = await ContactInfo.findOne({ key: "main" }).lean();
  response.status(200).json({ contactInfo });
}

export async function updateContactInformation(request, response) {
  const contactInfo = await ContactInfo.findOneAndUpdate(
    { key: "main" },
    { $set: validateContactInformation(request.body) },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );
  response.status(200).json({ contactInfo });
}
