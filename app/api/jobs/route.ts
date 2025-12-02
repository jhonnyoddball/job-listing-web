import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user || !session.user.id) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  try {
    const data = await request.json();

    const newJob = await prisma.job.create({
      data: {
        ...data,
        postedById: session.user.id,
      },
    });

    return NextResponse.json(newJob);
  } catch (e) {
    return NextResponse.json(
      { error: `Failed to create job listing. ${e}` },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { postedAt: "desc" },
    });

    return NextResponse.json(jobs);
  } catch (e) {
    return NextResponse.json(
      { error: `Failed to create job listing. ${e}` },
      { status: 500 },
    );
  }
}
