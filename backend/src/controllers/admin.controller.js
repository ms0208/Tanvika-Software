import Career from "../models/career.model.js";
import ContactInquiry from "../models/contact-inquiry.model.js";
import ContactInfo from "../models/contact-info.model.js";
import Industry from "../models/industry.model.js";
import PageContent from "../models/page-content.model.js";
import Portfolio from "../models/portfolio.model.js";
import Service from "../models/service.model.js";
import Testimonial from "../models/testimonial.model.js";
import { httpError } from "../utils/http-error.js";
import { validateEnquiryUpdate } from "../validators/content.validators.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getDashboardStats(_request, response) {
  const [
    totalEnquiries,
    totalProjects,
    totalServices,
    totalPortfolioItems,
    totalTestimonials,
    recentEnquiries,
    service,
    industry,
    portfolio,
    testimonial,
    pageContent,
    contactInfo,
    career,
  ] = await Promise.all([
    ContactInquiry.countDocuments(),
    Portfolio.countDocuments({ isPublished: true }),
    Service.countDocuments(),
    Portfolio.countDocuments(),
    Testimonial.countDocuments(),
    ContactInquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    Service.findOne().sort({ updatedAt: -1 }).lean(),
    Industry.findOne().sort({ updatedAt: -1 }).lean(),
    Portfolio.findOne().sort({ updatedAt: -1 }).lean(),
    Testimonial.findOne().sort({ updatedAt: -1 }).lean(),
    PageContent.findOne().sort({ updatedAt: -1 }).lean(),
    ContactInfo.findOne().sort({ updatedAt: -1 }).lean(),
    Career.findOne().sort({ updatedAt: -1 }).lean(),
  ]);

  const recentActivity = [
    ...[
      [service, "Service"],
      [industry, "Industry"],
      [portfolio, "Portfolio item"],
      [testimonial, "Testimonial"],
      [pageContent, "Website page"],
      [contactInfo, "Contact information"],
      [career, "Career"],
    ]
      .filter(([record]) => record)
      .map(([record, label]) => ({
        type: label,
        title: record.title ?? record.name ?? record.page ?? record.key ?? label,
        date: record.updatedAt ?? record.createdAt,
      })),
    ...recentEnquiries.slice(0, 3).map((enquiry) => ({
      type: "Enquiry",
      title: enquiry.name,
      date: enquiry.createdAt,
    })),
  ]
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
    .slice(0, 8);

  response.status(200).json({
    stats: {
      totalEnquiries,
      totalContactSubmissions: totalEnquiries,
      totalProjects,
      totalServices,
      totalPortfolioItems,
      totalTestimonials,
    },
    recentEnquiries,
    recentActivity,
  });
}

export async function listEnquiries(request, response) {
  const filter = {};
  const status = typeof request.query.status === "string" ? request.query.status : "";
  const search = typeof request.query.q === "string" ? request.query.q.trim().slice(0, 100) : "";
  if (status) {
    if (!["New", "Contacted", "In Progress", "Converted", "Closed"].includes(status)) {
      throw httpError(400, "Select a valid enquiry status.");
    }
    filter.status = status;
  }
  if (search) {
    const escaped = escapeRegex(search);
    filter.$or = [
      { name: { $regex: escaped, $options: "i" } },
      { email: { $regex: escaped, $options: "i" } },
      { companyName: { $regex: escaped, $options: "i" } },
      { service: { $regex: escaped, $options: "i" } },
    ];
  }
  const inquiries = await ContactInquiry.find(filter).sort({ createdAt: -1 }).limit(500).lean();
  response.status(200).json({ inquiries });
}

export async function getEnquiry(request, response) {
  const inquiry = await ContactInquiry.findById(request.params.id).lean();
  if (!inquiry) throw httpError(404, "Enquiry not found.");
  response.status(200).json({ inquiry });
}

export async function updateEnquiry(request, response) {
  const updates = validateEnquiryUpdate(request.body);
  const inquiry = await ContactInquiry.findById(request.params.id);
  if (!inquiry) throw httpError(404, "Enquiry not found.");
  if (updates.status) inquiry.status = updates.status;
  if (updates.internalNote) {
    inquiry.internalNotes.push({
      text: updates.internalNote,
      createdBy: request.authUser.email,
      createdAt: new Date(),
    });
  }
  await inquiry.save();
  response.status(200).json({ inquiry });
}

export async function deleteEnquiry(request, response) {
  const inquiry = await ContactInquiry.findByIdAndDelete(request.params.id);
  if (!inquiry) throw httpError(404, "Enquiry not found.");
  response.status(200).json({ message: "Enquiry deleted." });
}
