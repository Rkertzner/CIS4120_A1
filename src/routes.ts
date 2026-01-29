import { createBrowserRouter } from "react-router";
import { SearchScreen } from "./components/SearchScreen";
import { CourseDetailScreen } from "./components/CourseDetailScreen";
import { SavedCoursesScreen } from "./components/SavedCoursesScreen";
import { CalendarScreen } from "./components/CalendarScreen";
import { CartScreen } from "./components/CartScreen"; // Added import
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: SearchScreen },
      { path: "course/:courseId", Component: CourseDetailScreen },
      { path: "saved", Component: SavedCoursesScreen },
      { path: "cart", Component: CartScreen }, // Added cart route
      { path: "calendar", Component: CalendarScreen },
    ],
  },
]);