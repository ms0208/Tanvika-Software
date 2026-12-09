import { validateContentResource } from "../validators/content.validators.js";
import { httpError } from "../utils/http-error.js";

export function createContentController(Model, kind) {
  return {
    async list(request, response) {
      const filter = request.authUser?.role === "admin" ? {} : { isPublished: true };
      const query = typeof request.query.q === "string" ? request.query.q.trim().slice(0, 100) : "";
      if (query) {
        const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        filter.$or = [
          { title: { $regex: escaped, $options: "i" } },
          { description: { $regex: escaped, $options: "i" } },
        ];
      }

      const items = await Model.find(filter)
        .sort({ featured: -1, updatedAt: -1 })
        .limit(200)
        .lean();
      response.status(200).json({ items });
    },

    async get(request, response) {
      const filter = { slug: request.params.slug };
      if (request.authUser?.role !== "admin") filter.isPublished = true;
      const item = await Model.findOne(filter).lean();
      if (!item) throw httpError(404, "Content not found.");
      response.status(200).json({ item });
    },

    async create(request, response) {
      const item = await Model.create(validateContentResource(kind, request.body));
      response.status(201).json({ item });
    },

    async update(request, response) {
      const item = await Model.findByIdAndUpdate(
        request.params.id,
        validateContentResource(kind, request.body),
        { new: true, runValidators: true },
      );
      if (!item) throw httpError(404, "Content not found.");
      response.status(200).json({ item });
    },

    async remove(request, response) {
      const item = await Model.findByIdAndDelete(request.params.id);
      if (!item) throw httpError(404, "Content not found.");
      response.status(200).json({ message: "Content deleted." });
    },
  };
}
