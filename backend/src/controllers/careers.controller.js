import Career from "../models/career.model.js";
import { httpError } from "../utils/http-error.js";

const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship", "Remote"];

function validateCareer(body) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const department = typeof body.department === "string" ? body.department.trim() : "";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const employmentType = typeof body.employmentType === "string" ? body.employmentType : "Full-time";
  const applyUrl = typeof body.applyUrl === "string" ? body.applyUrl.trim() : "";
  const requirements = Array.isArray(body.requirements)
    ? body.requirements
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 20)
    : [];

  if (!title || !department || !location || !description) {
    throw httpError(400, "Title, department, location, and description are required.");
  }
  if (!employmentTypes.includes(employmentType)) {
    throw httpError(400, "Invalid employment type.");
  }
  if (title.length > 150 || department.length > 100 || location.length > 100 || description.length > 3000) {
    throw httpError(400, "One or more career fields are too long.");
  }

  if (applyUrl) {
    try {
      const url = new URL(applyUrl);
      if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      throw httpError(400, "Apply URL must be a valid HTTP, HTTPS, or mailto URL.");
    }
  }

  return {
    title,
    department,
    location,
    employmentType,
    description,
    requirements,
    applyUrl,
    isActive: typeof body.isActive === "boolean" ? body.isActive : true,
  };
}

export async function listCareers(request, response) {
  const includeInactive = request.authUser?.role === "admin" && request.query.includeInactive === "true";
  const filter = includeInactive ? {} : { isActive: true };
  const careers = await Career.find(filter).sort({ createdAt: -1 });
  response.status(200).json({ careers });
}

export async function createCareer(request, response) {
  const career = await Career.create(validateCareer(request.body));
  response.status(201).json({ career });
}

export async function updateCareer(request, response) {
  const career = await Career.findByIdAndUpdate(
    request.params.id,
    validateCareer(request.body),
    { new: true, runValidators: true },
  );

  if (!career) {
    throw httpError(404, "Career not found.");
  }

  response.status(200).json({ career });
}

export async function deleteCareer(request, response) {
  const career = await Career.findByIdAndDelete(request.params.id);
  if (!career) {
    throw httpError(404, "Career not found.");
  }

  response.status(200).json({ message: "Career deleted." });
}
