"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function CoursePage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/course")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCourses(data.courses);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="mt-[80px] text-center">Đang tải...</p>;

  return (
    <div className="mt-[80px] max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Khóa học hiện có</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Link
            key={course.id}
            className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition"
            href={`/course/${course.id}`}
          >
            <h2 className="text-xl text-gray-600 font-semibold mb-2">
              {course.title}
            </h2>
            <p className="text-gray-600 mb-3 line-clamp-3">
              {course.description}
            </p>
            <p className="text-sm text-gray-500 mb-1">
              Trình độ: {course.level}
            </p>
            <p className="text-sm text-gray-500 mb-1">
              Thời lượng: {course.duration_week} tuần | {course.total_session}{" "}
              buổi
            </p>
            <p className="text-orange-600 font-bold mb-3">
              {course.price.toLocaleString()} VNĐ
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
