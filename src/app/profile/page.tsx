"use client";
import { usePathname } from "next/navigation";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StudentContext } from "../components/StudentContext";
import { TeacherContext } from "../components/TeacherContext";
import { useContext } from "react";

interface Student {
  id: number;
  name: String;
  email: String;
  phone: String;
  password: String;
  completed_session: number;
}
export default function ProfilePage() {
  const { student, setStudent } = useContext(StudentContext);
  const { teacher, setTeacher } = useContext(TeacherContext);
  const router = useRouter();
  const handleLogout = () => {
    if (student) {
      setStudent(null);
      localStorage.removeItem("student");
    }
    if (teacher) {
      setTeacher(null);
      localStorage.removeItem("teacher");
    }
    localStorage.removeItem("token");
    router.push("/");
  };

  // Load dữ liệu từ localStorage nếu refresh
  useEffect(() => {
    const storedStudent = localStorage.getItem("student");
    if (storedStudent && storedStudent !== "undefined") {
      setStudent(JSON.parse(storedStudent));
    }

    const storedTeacher = localStorage.getItem("teacher");
    if (storedTeacher && storedTeacher !== "undefined") {
      setTeacher(JSON.parse(storedTeacher));
    }
  }, []);

  if (!student && !teacher) {
    return <div className="p-8">Bạn chưa đăng nhập!</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      {student && (
        <div className="px-14 py-4 bg-gradient-to-r from-teal-400 to-blue-500 rounded-xl">
          <h1 className="text-3xl font-bold mb-6">Thông tin cá nhân</h1>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Tên:</strong> {student.name}
          </p>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Email:</strong> {student.email}
          </p>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Điện thoại:</strong> {student.phone}
          </p>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Buổi học hoàn thành:</strong> {student.completed_session}
          </p>
          <button
            className="py-2 px-4 bg-red-500 rounded-xl text-center"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </div>
      )}

      {teacher && (
        <div className="px-14 py-4 bg-gradient-to-r from-teal-400 to-blue-500 rounded-xl">
          <h1 className="text-3xl font-bold mb-6">Thông tin cá nhân</h1>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Tên:</strong> {teacher.name}
          </p>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Email:</strong> {teacher.email}
          </p>
          <p className="bg-amber-50 rounded-xl px-2 py-4 mb-4">
            <strong>Điện thoại:</strong> {teacher.phone}
          </p>
          <button
            className="py-2 px-4 bg-red-500 rounded-xl text-center"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </div>
      )}
    </div>
  );
}
