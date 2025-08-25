"use client";
import { createContext, useState, useEffect, ReactNode } from "react";

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  completed_session: number;
}

interface ContextType {
  student: Student | null;
  setStudent: (s: Student | null) => void;
}

export const StudentContext = createContext<ContextType>({
  student: null,
  setStudent: () => {},
});

export function StudentProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("student");
    try {
      if (stored && stored !== "undefined") {
        setStudent(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Lỗi khi parse student từ localStorage:", error);
      setStudent(null);
    }
  }, []);

  return (
    <StudentContext.Provider value={{ student, setStudent }}>
      {children}
    </StudentContext.Provider>
  );
}
