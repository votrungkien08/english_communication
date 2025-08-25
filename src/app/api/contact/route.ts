import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const submission = await prisma.contactCustomer.create({
      data: {
        fullName: body.fullName,
        phone: body.phone,
        email: body.email,
        message: body.message,
      },
    });
    console.log(" Contact form submitted:", submission);
    return NextResponse.json({ success: true, submission });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Something went wrong" },
      { status: 500 }
    );
  }
}
