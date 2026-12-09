import assert from "node:assert/strict";
import test from "node:test";
import { detectImageFormat } from "../src/utils/image-format.js";

test("detects supported image formats from their file signatures", () => {
  assert.equal(
    detectImageFormat(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    "png",
  );
  assert.equal(detectImageFormat(Buffer.from([0xff, 0xd8, 0xff])), "jpg");
  assert.equal(detectImageFormat(Buffer.from("RIFF0000WEBP")), "webp");
});

test("rejects files that are not a supported image format", () => {
  assert.equal(detectImageFormat(Buffer.from("<svg></svg>")), null);
  assert.equal(detectImageFormat(Buffer.from("not an image")), null);
});
