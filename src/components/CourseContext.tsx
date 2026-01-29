import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Course {
  id: string;
  code: string;
  title: string;
  section: string;
  instructor: string;
  meetingTime: string;
  credits: number;
  capacity: {
    current: number;
    max: number;
    status: 'open' | 'waitlist' | 'full';
  };
  requiresPermission: boolean;
  description: string;
  email: string;
  review?: {
    difficulty: number;
    workload: number;
    rating: number;
  };
}

interface CourseContextType {
  savedCourses: Course[];
  cartCourses: Course[];
  toggleSaved: (course: Course) => void;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  isSaved: (courseId: string) => boolean;
  isInCart: (courseId: string) => boolean;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export function CourseProvider({ children }: { children: ReactNode }) {
  const [savedCourses, setSavedCourses] = useState<Course[]>([]);
  const [cartCourses, setCartCourses] = useState<Course[]>([]);

  const toggleSaved = (course: Course) => {
    setSavedCourses(prev => {
      const exists = prev.find(c => c.id === course.id);
      if (exists) {
        return prev.filter(c => c.id !== course.id);
      } else {
        return [...prev, course];
      }
    });
  };

  const addToCart = (course: Course) => {
    setCartCourses(prev => {
      const exists = prev.find(c => c.id === course.id);
      if (!exists) {
        return [...prev, course];
      }
      return prev;
    });
  };

  const removeFromCart = (courseId: string) => {
    setCartCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const isSaved = (courseId: string) => {
    return savedCourses.some(c => c.id === courseId);
  };

  const isInCart = (courseId: string) => {
    return cartCourses.some(c => c.id === courseId);
  };

  return (
    <CourseContext.Provider
      value={{
        savedCourses,
        cartCourses,
        toggleSaved,
        addToCart,
        removeFromCart,
        isSaved,
        isInCart,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
}
