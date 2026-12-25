import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { Category, Prisma } from "@prisma/client";
import { auth } from "../../../../auth";
import { generateSlug } from "@/lib/utils";
import {
  deleteImage,
  UploadError,
  uploadImage,
} from "@/services/cloudinary.service";

export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const parsedPage = Number(searchParams.get("page"));
  const catg = searchParams.get("category");
  const userName = searchParams.get("userName");
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const DATA_PER_PAGE = 10;
  const query: Prisma.PostFindManyArgs = {
    orderBy: { createdAt: "desc" },
    take: DATA_PER_PAGE,
    skip: DATA_PER_PAGE * (currentPage - 1),
    include: { category: true, user: true },
    where: {
      ...(catg && { categorySlug: catg }),
      ...(userName && { user: { userName } }),
    },
  };
  try {
    const [posts, count] = await prisma.$transaction([
      prisma.post.findMany(query),
      prisma.post.count({ where: query.where }),
    ]);
    let categoryDetail: Category | null = null;
    if (catg) {
      categoryDetail = await prisma.category.findUnique({
        where: { slug: catg },
      });
    }
    const totalPages = Math.ceil(count / DATA_PER_PAGE);
    return NextResponse.json(
      { posts, currentPage, totalPages, category: categoryDetail },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get Blogs API Error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
};

export const POST = auth(async (req) => {
  let uploadedPublicId: string | undefined;
  try {
    if (!req.auth?.user?.email) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }
    const formData = await req.formData();
    const title = formData.get("title");
    const content = formData.get("content");
    const category = formData.get("category");
    const file = formData.get("file");
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof content !== "string" ||
      !content.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      !(file instanceof File)
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    const existingCatg = await prisma.category.findUnique({
      where: { slug: category },
      select: { slug: true },
    });
    if (!existingCatg) {
      return NextResponse.json(
        { message: "Invalid category" },
        { status: 400 },
      );
    }

    const image = await uploadImage(file);
    uploadedPublicId = image.public_id;

    const titleSlug = generateSlug(title);
    const resp = await prisma.post.create({
      data: {
        title,
        desc: content,
        categorySlug: category,
        userEmail: req.auth.user.email,
        slug: titleSlug,
        img: image.secure_url,
        imgPublicId: image.public_id,
      },
    });
    return NextResponse.json(
      {
        message: "Blog published successfully",
        post: resp,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Publish post error:", error);
    // Cleanup uploaded image if post creation fails
    if (uploadedPublicId) {
      try {
        await deleteImage(uploadedPublicId);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }
    if (error instanceof UploadError) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
});
