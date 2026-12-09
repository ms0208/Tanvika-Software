import ContactInquiry from "../models/contact-inquiry.model.js";
import { validateContactInquiry } from "../validators/contact.validators.js";
import { httpError } from "../utils/http-error.js";

export async function listContactInquiries(_request, response) {
  const inquiries = await ContactInquiry.find()
    .select("name email phone companyName service budget message status internalNotes createdAt updatedAt")
    .sort({ createdAt: -1 })
    .lean();

  response.status(200).json({ inquiries });
}

export async function createContactInquiry(request, response) {
  const data = validateContactInquiry(request.body);
  const duplicate = await ContactInquiry.exists({
    email: data.email,
    message: data.message,
    createdAt: { $gte: new Date(Date.now() - 10 * 60 * 1000) },
  });
  if (duplicate) throw httpError(409, "This enquiry was already received. Please wait before submitting it again.");

  const inquiry = await ContactInquiry.create(data);
  response.status(201).json({
    message: "Your enquiry has been received.",
    inquiryId: inquiry.id,
  });
}
