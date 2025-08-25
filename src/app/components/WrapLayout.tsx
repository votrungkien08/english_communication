"use client";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function WrapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // const isLoginPage = pathname === "/login";
  const isProfilePage = pathname === "/profile";
  const layoutHidden = isProfilePage;

  return (
    <>
      {!layoutHidden && <Header />}
      {children}
      {!layoutHidden && <Footer />}
    </>
  );
}
