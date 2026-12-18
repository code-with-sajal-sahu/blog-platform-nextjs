import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export const GET = async (_req: NextRequest, { params }: { params: Promise<{ userName: string }> }) => {
  const {userName} = await params;
  try {
    const data = await prisma.user.findUnique({
      where: { userName: userName },
      select: {
        name: true,
        userName: true,
        image: true,
        createdAt: true,
      }
    });
    console.log(data)
    if(!data){
      return NextResponse.json({ error: "User not found" }, { status: 400 });
    }
    return NextResponse.json({ user: data }, { status: 200 });
  } catch (error) {
    console.error("Get User Profile Error: ", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
};
