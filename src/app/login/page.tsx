"use client";
import { usePathname } from "next/navigation";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { StudentContext } from "../components/StudentContext";
import { TeacherContext } from "../components/TeacherContext";
import { NextResponse } from "next/server";
export default function LoginPage() {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { student, setStudent } = useContext(StudentContext);
  const { teacher, setTeacher } = useContext(TeacherContext);

  const handleSubmitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Login response:", data);
      if (!response.ok) {
        console.error("Đăng nhập thất bại:", data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role); // Lưu role
      if (data.role === "student") {
        localStorage.setItem("student", JSON.stringify(data.student));
        setStudent(data.student);
        router.push("/");
      } else if (data.role === "teacher") {
        localStorage.setItem("teacher", JSON.stringify(data.teacher));
        setTeacher(data.teacher);
        router.push("/");
      }

      console.log("Đăng nhập thành công:", data, "Role:", data.role);
    } catch (error) {
      console.error("Error during login:", error);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-sm p-6 shadow rounded">
        <h1 className="text-2xl font-bold mb-4">Đăng nhập</h1>
        <form onSubmit={handleSubmitLogin} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email hoặc số điện thoại"
            className="w-full p-2 border rounded"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mật khẩu"
            className="w-full p-2 border rounded"
          />
          <button className="w-full bg-green-600 text-white py-2 rounded">
            Đăng nhập
          </button>
        </form>

        <div className="mt-4">
          <p>
            Chưa có tài khoản?{" "}
            <a href="/register" className="text-blue-600">
              Đăng ký ngay
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
