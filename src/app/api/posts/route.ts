import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { Category, Prisma } from "@prisma/client";
import { auth } from "../../../../auth";
import { generateSlug } from "../../../../lib/utils";
export const GET = async (req: NextRequest) => {
  const searchParams = req.nextUrl.searchParams;
  const parsedPage = Number(searchParams.get("page"));
  const catg = searchParams.get("category");
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const DATA_PER_PAGE = 10;
  const query : Prisma.PostFindManyArgs = {
    orderBy: {createdAt: "desc"},
    take: DATA_PER_PAGE,
    skip: DATA_PER_PAGE * (currentPage - 1),
    include: { category: true, user: true },
    where: {
      ...(!!catg && { categorySlug: catg }),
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
        where: { slug: "catg" },
      });
    }
    const totalPages = Math.ceil(count / DATA_PER_PAGE);
    return NextResponse.json(
      { posts, currentPage, totalPages, category: categoryDetail },
      { status: 200 },
    );
  } catch (error) {
    console.error("Post API Error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 200 },
    );
  }
};

export const POST = auth(async (req) => {
  try {
    if (!req.auth?.user?.email) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 },
      );
    }
    const { title, content, category, img } = await req.json();
    if (!title || !content || !category) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }
    if (
      img &&
      (typeof img !== "string" ||
        img.length > 4_300_000 ||
        !/^data:image\/(png|jpeg|gif|webp);base64,/.test(img))
    ) {
      return NextResponse.json(
        { message: "The banner image must be PNG, JPG, GIF or WebP and under 3 MB." },
        { status: 400 },
      );
    }
    const titleSlug = generateSlug(title);
    const resp = await prisma.post.create({
      data: {
        title,
        desc: content,
        categorySlug: category,
        userEmail: req.auth.user.email,
        slug: titleSlug,
        img: typeof img === "string" ? img.trim() : "",
      },
    });
    console.log("Blog add: ", resp)
    return NextResponse.json(
      {
        message: "Comment added successfully",
        comment: resp,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Post Blog Error: ", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
});
