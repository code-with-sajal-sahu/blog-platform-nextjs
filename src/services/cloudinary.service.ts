import { randomUUID } from "crypto";
import cloudinary from "../../lib/cloudinary";
import { fileTypeFromBuffer } from "file-type";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface UploadResult {
  secure_url: string;
  public_id: string;
}
export class UploadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UploadError";
  }
}
export async function uploadImage(file: File): Promise<UploadResult> {
  if (file.size === 0) {
    throw new UploadError("File cannot be empty");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new UploadError("Image must be less than 5MB");
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  const fileType = await fileTypeFromBuffer(buffer);

  if (!fileType || !ALLOWED_MIME_TYPES.includes(fileType.mime)) {
    throw new UploadError("Invalid image format");
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "my-blog/posts",
        public_id: randomUUID(),
        resource_type: "image",
        overwrite: false,
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Image upload failed"));
          return;
        }

        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      },
    );

    stream.end(buffer);
  });
}

export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });
}
