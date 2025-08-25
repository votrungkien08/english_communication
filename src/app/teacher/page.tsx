"use client";
import { useEffect, useState } from "react";
import { CircleUserRound, Star, MessageCircle } from "lucide-react";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  completed_session: number;
}

interface Review {
  id: number;
  teacher_Id: number;
  student_Id: number;
  comment: string;
  rating: number;
  student: Student;
}

interface Teacher {
  id: number;
  name: string;
  email: string;
  phone: string;
  country: string;
  review: Review[];
}

export default function TeacherPage() {
  const [listTeacher, setListTeacher] = useState<Teacher[]>([]);

  useEffect(() => {
    fetch("api/teacher")
      .then((response) => response.json())
      .then((data) => setListTeacher(data))
      .catch((error) => console.error("Error fetching teachers:", error));
  }, []);

  return (
    <div className="my-[80px] max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center">
        Danh sách Giảng viên
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listTeacher.map((teacher) => {
          const avgRating =
            teacher.review.length > 0
              ? (
                  teacher.review.reduce((sum, r) => sum + r.rating, 0) /
                  teacher.review.length
                ).toFixed(1)
              : "0";

          return (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {/* Header teacher */}
              <div className="flex items-center gap-4 bg-gradient-to-r from-blue-400 to-purple-600 p-4">
                <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  <CircleUserRound className="w-12 h-12 text-white" />
                </div>
                <div className="text-white">
                  <h2 className="text-2xl font-bold">{teacher.name}</h2>
                  <p className="text-sm">{teacher.country}</p>
                </div>
              </div>

              {/* Reviews */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400" />
                    <span className="font-semibold">{avgRating}/5</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <MessageCircle className="w-4 h-4" />
                    <span>{teacher.review.length} reviews</span>
                  </div>
                </div>

                {teacher.review.map((review) => (
                  <div
                    key={review.id}
                    className="border-l-4 border-blue-400 bg-gray-50 p-3 mb-3 rounded-md"
                  >
                    <p className="font-semibold">{review.student.name}</p>
                    <p className="text-gray-700">{review.comment}</p>
                    <p className="text-sm text-gray-500">
                      Rating: {review.rating}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
