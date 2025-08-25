"use client";
import { useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
export default function HeroSection() {
  const [showFormRegister, setShowFormRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName,
          phone: phone,
          email: email,
          message: message,
        }),
      });
      const data = await response.json();

      if (data.success) {
        console.log("Form submitted successfully:", data.submission);
        setFullName("");
        setPhone("");
        setEmail("");
        setMessage("");
        setShowFormRegister(false);
        toast.success("Cảm ơn bạn đã gửi thông tin! Chúng tôi sẽ liên hệ sớm.");
      } else {
        console.error("Error submitting form:", data.error);
        toast.error("Có lỗi xảy ra khi gửi thông tin.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  return (
    <section className="bg-green-50 relative overflow-visible mt-[80px]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Text bên trái */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
            Tiếng Anh trực tuyến 1 kèm 1 <br />
            Giải pháp bứt phá thần tốc
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            Học tiếng Anh trực tuyến 1 kèm 1 cùng 3000+ giáo viên chất lượng cao
            đến từ Anh, Úc, Mỹ, Canada, Philippines và Việt Nam.
          </p>
          <button
            onClick={() => setShowFormRegister(true)}
            className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
          >
            Đăng ký ngay
          </button>
        </div>

        {showFormRegister && (
          <div
            onClick={() => setShowFormRegister(false)}
            className=" fixed inset-0 bg-black/50 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-lg w-[700px] p-6 relative "
            >
              {/* Nút đóng */}
              <button
                onClick={() => setShowFormRegister(false)}
                className="absolute cursor-pointer top-2 right-3 text-gray-500 hover:text-gray-800 text-xl"
              >
                <X className="w-8 h-8" />
              </button>

              <h2 className="text-xl font-bold text-green-700 text-center mb-4">
                Đăng kí nhận tư vấn
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Họ tên */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    HỌ TÊN<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập họ tên"
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                {/* Điện thoại */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    ĐIỆN THOẠI LIÊN HỆ<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="Nhập số điện thoại"
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    placeholder="Nhập email"
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Lời nhắn */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    LỜI NHẮN
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Cho chúng tôi biết thời điểm bạn có thể nghe máy cùng với bất kì lời nhắn hoặc thắc mắc nào"
                    className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                  />
                </div>

                {/* Nút đăng ký */}
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition"
                >
                  Đăng kí ngay
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
