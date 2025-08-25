import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import qs from "qs";
import dayjs from "dayjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

function sortObject(obj: any) {
  const sorted: any = {};
  const keys = Object.keys(obj).sort();
  keys.forEach((key) => (sorted[key] = obj[key]));
  return sorted;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { courseId, studentId: studentIdFromBody } = body;

    // 1. Validate courseId
    if (!courseId || !Number.isInteger(courseId)) {
      return NextResponse.json(
        { message: "Invalid or missing courseId" },
        { status: 400 }
      );
    }

    // 2. Get studentId from token or body
    let studentId;
    const authHeader = req.headers.get("Authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.replace("Bearer ", "");
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        // Adjust this based on your token's structure, e.g., decoded.id, decoded.userId, or decoded.email
        const userId = decoded.id || decoded.userId || decoded.sub; // Common JWT fields
        if (!userId) {
          return NextResponse.json(
            { message: "Invalid token: No user identifier found" },
            { status: 401 }
          );
        }
        // Fetch student by userId or email
        const student = await prisma.student.findFirst({
          where: {
            OR: [
              { id: Number(userId) }, // If userId is the student ID
              { email: decoded.email }, // If email is in the token
            ],
          },
        });
        if (!student) {
          return NextResponse.json(
            { message: "Student not found for this token" },
            { status: 404 }
          );
        }
        studentId = student.id;
      } catch (error) {
        return NextResponse.json(
          { message: "Unauthorized: Invalid token" },
          { status: 401 }
        );
      }
    } else if (studentIdFromBody && Number.isInteger(studentIdFromBody)) {
      // Fallback to studentId from body if token is not used
      const student = await prisma.student.findUnique({
        where: { id: studentIdFromBody },
      });
      if (!student) {
        return NextResponse.json(
          { message: "Student not found" },
          { status: 404 }
        );
      }
      studentId = studentIdFromBody;
    } else {
      return NextResponse.json(
        { message: "Unauthorized: Missing token or studentId" },
        { status: 401 }
      );
    }

    // 3. Validate course existence
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json(
        { message: "Course not found" },
        { status: 404 }
      );
    }

    // 4. Check nếu đã có Enrollment PAID thì chặn
    const existingEnrollment = await prisma.enrollments.findFirst({
      where: {
        student_Id: studentId,
        course_Id: courseId,
        payment_status: "PAID", // chỉ chặn khi đã trả tiền
      },
    });
    if (existingEnrollment) {
      return NextResponse.json(
        { message: "Student is already enrolled in this course" },
        { status: 400 }
      );
    }

    // 5. Tạo transaction trước
    const transaction = await prisma.transaction.create({
      data: {
        studentId: studentId,
        courseId: courseId,
        amount: course.price,
        status: "PENDING",
        vnp_OrderInfo: `Thanh toan khoa hoc ${course.title}`,
      },
    });

    // 6. Create secure hash
    const tmnCode = process.env.VNP_TMN_CODE!;
    const secretKey = process.env.VNP_HASH_SECRET!;
    const vnpUrl = process.env.VNP_URL!;
    const returnUrl = process.env.VNP_RETURN_URL!;

    const date = new Date();
    const createDate = dayjs(date).format("YYYYMMDDHHmmss");

    const orderId = transaction.id.toString();

    let vnp_Params: any = {
      vnp_Version: "2.1.0",
      vnp_Command: "pay",
      vnp_TmnCode: tmnCode,
      vnp_Locale: "vn",
      vnp_CurrCode: "VND",
      vnp_TxnRef: orderId,
      vnp_OrderInfo: transaction.vnp_OrderInfo,
      vnp_OrderType: "billpayment",
      vnp_Amount: course.price * 100,
      vnp_ReturnUrl: returnUrl,
      vnp_IpAddr: req.headers.get("x-forwarded-for") || "127.0.0.1",
      vnp_CreateDate: createDate,
    };

    // 8. Create secure hash
    vnp_Params = sortObject(vnp_Params);
    const signData = qs.stringify(vnp_Params, { encode: false });
    const hmac = crypto.createHmac("sha512", secretKey);
    const signed = hmac.update(Buffer.from(signData, "utf-8")).digest("hex");
    vnp_Params["vnp_SecureHash"] = signed;

    const paymentUrl =
      vnpUrl + "?" + qs.stringify(vnp_Params, { encode: true });

    return NextResponse.json({ paymentUrl });
  } catch (error: any) {
    console.error("Payment create error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
