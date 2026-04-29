import { createBrowserRouter } from "react-router";
import Homepage from "./pages/Homepage";
import ProjectDetail from "./pages/ProjectDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Homepage,
  },
  {
    path: "/project/:id",
    Component: ProjectDetail,
  },
]);
