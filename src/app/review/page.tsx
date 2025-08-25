"use client";
import { useEffect, useState } from "react";

interface Review {
  id: number;
  teacher_Id: number;
  student_Id: number;
  comment: string;
  rating: number;
  student: {
    id: number;
    name: string;
    email: string;
    phone: string;
  };
}

export default function ReviewPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch("/api/review")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setReviews(data.reviews);
      });
  }, []);

  return (
    <div className="max-w-4xl my-[120px] mx-auto  px-4">
      <h3 className="text-2xl font-bold mb-6 text-center">
        Đánh giá từ học viên
      </h3>

      {reviews.length === 0 ? (
        <p className="text-gray-500 italic text-center">
          Chưa có đánh giá nào.
        </p>
      ) : (
        <ul className="space-y-6">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Avatar giả */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold text-lg">
                  {review.student.name.charAt(0)}
                </div>
              </div>

              {/* Nội dung review */}
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-800">
                    {review.student.name}
                  </h4>
                  <span className="text-yellow-500 ml-2 font-semibold">
                    {review.rating}/5 ⭐
                  </span>
                </div>
                <p className="text-gray-700 mt-1">"{review.comment}"</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
