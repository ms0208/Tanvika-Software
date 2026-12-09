import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import PageContent from "../models/page-content.model.js";
import { detectImageFormat } from "../utils/image-format.js";
import { httpError } from "../utils/http-error.js";
import { uploadDirectory } from "../utils/upload-storage.js";
import { validatePageContent } from "../validators/content.validators.js";

export const uploadPageImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
}).single("image");

export async function getPageContent(request, response) {
  const pageContent = await PageContent.findOne({ page: request.params.page }).lean();
  response.status(200).json({ pageContent });
}

export async function uploadAboutImage(request, response) {
  if (!request.file) {
    throw httpError(400, "Select an image file to upload.");
  }

  const extension = detectImageFormat(request.file.buffer);
  if (!extension) {
    throw httpError(400, "Only valid JPEG, PNG, or WebP images can be uploaded.");
  }

  const filename = `${randomUUID()}.${extension}`;
  const imageUrl = `/uploads/${filename}`;
  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(path.join(uploadDirectory, filename), request.file.buffer, { flag: "wx" });

  response.status(201).json({ imageUrl });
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
