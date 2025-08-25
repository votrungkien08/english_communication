"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CircleUser } from "lucide-react";
import toast from "react-hot-toast";
export default function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/course/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCourse(data.course);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmitRegisterCourse = async () => {
    const token = localStorage.getItem("token");
    const studentData = localStorage.getItem("student");
    const role = localStorage.getItem("role");
    if (!token) {
      toast.error("Bạn cần đăng nhập để đăng ký khóa học");
      window.location.href = "/login";
      return;
    }
    if (role !== "student") {
      toast.error("Chỉ học viên mới có thể đăng ký khóa học");
      return;
    }
    if (!studentData) {
      toast.error("Không tìm thấy thông tin học viên. Vui lòng đăng nhập lại.");
      window.location.href = "/login";
      return;
    }
    const student = JSON.parse(studentData); // Parse JSON để lấy object student
    const studentId = student.id; // Lấy id từ object student
    if (!studentId) {
      toast.error("Không tìm thấy ID học viên. Vui lòng đăng nhập lại.");
      window.location.href = "/login";
      return;
    }
    try {
      const response = await fetch("/api/payment/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          courseId: course.id,
          studentId: parseInt(studentId), // Ensure studentId is an integer
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Failed to create payment");
        return;
      }
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        toast.error(data.message || "Failed to create payment");
        console.error("Failed to create payment:", data);
      }
    } catch (error) {
      toast.error("Đã xảy ra lỗi khi đăng ký khóa học");
      console.error("Error:", error);
    }
  };

  if (loading) return <p className="mt-[80px] text-center">Đang tải...</p>;
  if (!course)
    return <p className="mt-[80px] text-center">Không tìm thấy khóa học</p>;

  return (
    <div className="mt-[80px] max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white shadow-lg rounded-2xl p-8 mb-8">
        <h1 className="text-4xl font-extrabold mb-4 text-gray-600">
          {course.title}
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          {course.description}
        </p>
        <button
          onClick={handleSubmitRegisterCourse}
          className="px-6 py-3 mb-4 cursor-pointer bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Đăng ký khóa học
        </button>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Trình độ</p>
            <p className="text-lg font-semibold">{course.level}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Thời lượng</p>
            <p className="text-lg font-semibold">{course.duration_week} tuần</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Số buổi</p>
            <p className="text-lg font-semibold">{course.total_session}</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Học phí</p>
            <p className="text-xl font-bold text-orange-600">
              {course.price.toLocaleString()} VNĐ
            </p>
          </div>
        </div>
      </div>

      {/* Giáo viên */}
      <div className="bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Giảng viên</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 shadow-md">
            <CircleUser className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xl font-bold">{course.teacher.name}</p>
            <p className="text-gray-600 italic mb-2">{course.teacher.bio}</p>
            <p className="text-gray-500 text-sm">
              Quốc gia:{" "}
              <span className="font-medium">{course.teacher.country}</span>
            </p>
          </div>
        </div>

        {/* Đánh giá học viên */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Đánh giá từ học viên</h3>
          {course.teacher.review.length === 0 ? (
            <p className="text-gray-500 italic">Chưa có đánh giá nào.</p>
          ) : (
            <ul className="space-y-6">
              {course.teacher.review.map((review: any, index: number) => (
                <li
                  key={index}
                  className="border rounded-lg p-4 shadow-sm bg-gray-50"
                >
                  <p className="text-gray-800 mb-2">"{review.comment}"</p>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{review.student.name}</span> –{" "}
                    {review.rating}/5 ⭐
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
