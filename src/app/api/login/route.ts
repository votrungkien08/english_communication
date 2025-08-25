"use client ";
import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    // Find student
    const student = await prisma.student.findUnique({
      where: { email },
    });

    if (student) {
      // password validation
      const isPasswordValid = await bcrypt.compare(password, student.password);
      if (!isPasswordValid) {
        return NextResponse.json({ message: "Sai mật khẩu" }, { status: 404 });
      }
      // jwt
      // 3. Tạo JWT token
      const token = jwt.sign(
        { id: student.id, email: student.email },
        process.env.JWT_SECRET!, // nhớ set trong .env
        { expiresIn: "1d" }
      );
      // Perform login logic here
      return NextResponse.json({
        message: "Đăng nhập thành công",
        token,
        student: { id: student.id, email: student.email },
        role: "student",
      });
    }
    // find teacher
    const teacher = await prisma.teacher.findUnique({
      where: { email },
    });

    if (teacher) {
      // password validation
      const isPasswordValid = await bcrypt.compare(password, teacher.password);
      if (!isPasswordValid) {
        return NextResponse.json({ message: "Sai mật khẩu" }, { status: 404 });
      }

      // jwt
      // 3. Tạo JWT token
      const token = jwt.sign(
        { id: teacher.id, email: teacher.email },
        process.env.JWT_SECRET!, // nhớ set trong .env
        { expiresIn: "1d" }
      );
      // Perform login logic here
      return NextResponse.json({
        message: "Đăng nhập thành công",
        token,
        teacher: { id: teacher.id, email: teacher.email },
        role: "teacher",
      });
    }

    return NextResponse.json(
      { message: "Người dùng không tồn tại" },
      { status: 404 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error in login route" },
      { status: 500 }
    );
  }
}
