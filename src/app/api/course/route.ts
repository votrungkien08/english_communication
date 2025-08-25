import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

// Public: GET courses
export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: { status: "ACTIVE" },
      include: { teacher: true },
    });
    return NextResponse.json({ success: true, courses });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Admin: POST new course
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const course = await prisma.course.create({ data });
    return NextResponse.json({ success: true, course });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
