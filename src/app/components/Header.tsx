"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ModeToggle } from "../../components/ModeToggle";
import { AlignJustify, X, CircleUserRound } from "lucide-react";
import { use, useState } from "react";
import { StudentContext } from "./StudentContext";
import { TeacherContext } from "./TeacherContext";
// import { useRouter } from "next/router";
import { useEffect } from "react";
import { useContext } from "react";
// import { Link, useNavigate, useLocation } from 'react-router-dom';
interface Student {
  id: number;
  name: String;
  email: String;
  phone: String;
  password: String;
  completed_session: number;
}
import Link from "next/link";
export default function Header() {
  // state open, closed nav tablet & mobile
  const [isOpen, setIsOpen] = useState(false);
  // state student from login localstorage
  const { student } = useContext(StudentContext);
  const { teacher } = useContext(TeacherContext);

  return (
    <header className="grid grid-cols-12 z-50 fixed left-0 top-0  gap-2 backdrop-blur-lg bg-white/30 w-full   h-[80px]  items-center px-8 ">
      {/* logo */}
      <div className="col-span-2  h-full">
        <a href="/">
          <img
            src="/logoEC.jpeg"
            alt="logo"
            className="mt-[10px] h-[50px] cursor-pointer  object-contain"
          />
        </a>
      </div>
      {/* navigation */}
      <nav className="col-span-10  items-center justify-between hidden lg:flex">
        <div className="flex items-center space-x-4 h-full">
          <a href="/teacher">Giáo viên</a>
          <a href="/course">Khoá học</a>
          <a target="_blank" href="https://www.facebook.com/antoree.co">
            Cộng đồng
          </a>
          <a href="/review">Đánh giá của học viên</a>
          <div className="relative group ">
            Về chúng tôi
            <div className="absolute z-50 hidden group-hover:block bg-gray-400 w-40 ">
              <a className="block px-4 py-2 hover:bg-neutral-600" href="">
                Về chúng tôi
              </a>
              <a className="block  px-4 py-2  hover:bg-neutral-600" href="">
                Thanh toán
              </a>
              <a className="block  px-4 py-2 hover:bg-neutral-600" href="">
                Liên hệ
              </a>
              <a className="block  px-4 py-2 hover:bg-neutral-600" href="">
                Trợ giúp
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 right-0">
          {/* button dark mode */}
          <ModeToggle></ModeToggle>
          <button className="rounded-xl bg-orange-600 cursor-pointer px-4 py-2 ">
            Học thử Miễn Phí ngay
          </button>
          {student || teacher ? (
            <Link href="/profile">
              <button className="rounded-xl flex items-center cursor-pointer ">
                <CircleUserRound className="w-10 h-10" />
              </button>
            </Link>
          ) : (
            <Link href="/login">
              <button className="rounded-xl bg-orange-600 cursor-pointer px-4 py-2 ">
                Đăng nhập
              </button>
            </Link>
          )}
        </div>
      </nav>

      {/* mobile */}
      <nav className="col-span-10 flex  items-center justify-end ">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex lg:hidden cursor-pointer"
        >
          {isOpen ? <X /> : <AlignJustify />}
        </button>
      </nav>

      {/* tablet & mobile */}
      {isOpen && (
        <div className="absolute top-[80px] w-full left-0 right-0 bottom-0 grid-cols-12 px-8 flex lg:hidden">
          <div className="flex flex-col space-y-4 w-full">
            <div className="flex flex-col space-y-4">
              <ModeToggle />
              <button className="bg-orange-600 cursor-pointer w-full rounded-xl px-4 py-2">
                Học thử Miễn Phí ngay
              </button>
              <button className="text-left cursor-pointer hover:underline text-orange-600 ">
                <Link href="/login">Đăng nhập</Link>
              </button>
            </div>
            <Link className="block" href="/teacher">
              Giáo viên
            </Link>
            <Link className="block" href="">
              Cộng đồng
            </Link>
            <Link className="block" href="">
              Đánh giá của học viên
            </Link>
            <Link className="block" href="">
              Về chúng tôi
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
