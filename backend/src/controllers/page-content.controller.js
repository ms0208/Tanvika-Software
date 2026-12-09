import PageContent from "../models/page-content.model.js";
import { validatePageContent } from "../validators/content.validators.js";

export async function getPageContent(request, response) {
  const pageContent = await PageContent.findOne({ page: request.params.page }).lean();
  response.status(200).json({ pageContent });
}

export async function updatePageContent(request, response) {
  const content = validatePageContent(request.params.page, request.body.content);
  const pageContent = await PageContent.findOneAndUpdate(
    { page: request.params.page },
    { $set: { content } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );
  response.status(200).json({ pageContent });
}
