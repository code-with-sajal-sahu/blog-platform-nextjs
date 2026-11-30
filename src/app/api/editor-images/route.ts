import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { UploadError, uploadImage } from "@/services/cloudinary.service";

export const POST = auth(async (request) => {
  if (!request.auth?.user?.email) return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ message: "Choose an image to upload" }, { status: 400 });
    const uploaded = await uploadImage(file);
    return NextResponse.json({ url: uploaded.secure_url });
  } catch (error) {
    const message = error instanceof UploadError ? error.message : "Image upload failed. Please try again.";
    return NextResponse.json({ message }, { status: error instanceof UploadError ? 400 : 500 });
  }
});
