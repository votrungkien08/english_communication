import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

// GET /api/courses/:id → lấy chi tiết 1 khóa học

export async function GET(req: Request, context: { params: { id: string } }) {
  const id = context.params.id;
  const courseId = Number(id);
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      teacher: { include: { review: { include: { student: true } } } },
    },
  });
  console.log("course ne", JSON.stringify(course, null, 3));
  if (!course) {
    return NextResponse.json(
      { success: false, message: "Course not found" },
      { status: 404 }
    );
  }
  return NextResponse.json({ success: true, course });
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const updated = await prisma.course.update({
    where: { id: Number(params.id) },
    data: body,
  });
  return NextResponse.json({ success: true, course: updated });
}

// DELETE /api/courses/:id → admin xóa khóa học
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  await prisma.course.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ success: true });
}
