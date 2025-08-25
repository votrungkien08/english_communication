"use client";
import {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
} from "react";

export interface Teacher {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  bio: string;
  country: string;
}

interface ContextType {
  teacher: Teacher | null;
  setTeacher: (t: Teacher | null) => void;
}

export const TeacherContext = createContext<ContextType>({
  teacher: null,
  setTeacher: () => {},
});

export function TeacherProvider({ children }: { children: ReactNode }) {
  const [teacher, setTeacher] = useState<Teacher | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("teacher");
    try {
      if (stored && stored !== "undefined") {
        setTeacher(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Lỗi khi parse teacher từ localStorage:", error);
      setTeacher(null);
    }
  }, []);

  return (
    <TeacherContext.Provider value={{ teacher, setTeacher }}>
      {children}
    </TeacherContext.Provider>
  );
}
