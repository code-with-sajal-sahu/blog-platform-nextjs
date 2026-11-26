import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { auth } from "../../../../../../auth";

export const GET = async (_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) => {
  const {slug} = await params;
  try {
    const data = await prisma.comment.findMany({
      where: { postSlug: slug! },
      select: {desc: true, user: { select: {name: true, image: true}}, createdAt: true},
      orderBy: {createdAt: "desc"}
    });
    return NextResponse.json({ comments: data }, { status: 200 });
  } catch (error) {
    console.error("Get Single Post Error: ", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
};

export const POST = auth(async (req, { params }) => {
  try {
    if(!req.auth?.user?.email){
      return NextResponse.json({message: "Not authenticated"}, {status: 401})
    }
    const { slug } = await params; 
    const {comment} = await req.json();
    if (typeof comment !== "string" || !comment.trim()) {
      return NextResponse.json(
        { message: "Comment is required" },
        { status: 400 }
      );
    }    
    const resp = await prisma.comment.create({data: {desc: comment, postSlug: slug, userEmail: req.auth.user.email}})
    return NextResponse.json(
      {
        message: "Comment added successfully",
        comment: resp,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Post comment Error: ", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
})