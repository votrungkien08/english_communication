import { Facebook, Youtube, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Hỗ trợ khách hàng */}
        <div>
          <h2 className="uppercase font-bold text-lg text-white mb-6">
            Hỗ trợ khách hàng
          </h2>
          <p className="mb-3">
            Hotline: <span className="font-semibold">0353 946 625</span>
          </p>
          <p>Email: votrungkien08012003@gmail.com</p>
        </div>

        {/* Thông tin dịch vụ */}
        <div>
          <h2 className="uppercase font-bold text-lg text-white mb-6">
            Thông tin dịch vụ
          </h2>
          <ul className="space-y-3">
            <li className="hover:text-white cursor-pointer">
              Điều khoản sử dụng
            </li>
            <li className="hover:text-white cursor-pointer">
              Chính sách bảo mật
            </li>
            <li className="hover:text-white cursor-pointer">
              Chính sách hoàn tiền
            </li>
            <li className="hover:text-white cursor-pointer">FAQs</li>
            <li className="hover:text-white cursor-pointer">Cam kết đầu ra</li>
          </ul>
        </div>

        {/* Kết nối */}
        <div>
          <h2 className="uppercase font-bold text-lg text-white mb-6">
            Kết nối với English Communication
          </h2>
          <button className="bg-emerald-600 hover:bg-emerald-700 transition px-6 py-3 rounded-xl font-semibold text-white mb-6">
            Trở thành giáo viên
          </button>
          <div className="flex gap-6 text-gray-400 text-2xl">
            <a href="#" className="hover:text-white">
              <Facebook />
            </a>
            <a href="#" className="hover:text-white">
              <MessageCircle />
            </a>
            <a href="#" className="hover:text-white">
              <Youtube />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} English Communication. All rights reserved.
      </div>
    </footer>
  );
}
