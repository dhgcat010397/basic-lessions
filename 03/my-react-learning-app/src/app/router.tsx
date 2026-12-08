import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { ArchitecturePage } from "../pages/ArchitecturePage";
import { HooksLabPage } from "../pages/HooksLabPage";
import { HomePage } from "../pages/HomePage";
import { LessonPage } from "../pages/LessonPage";
import { LessonsPage } from "../pages/LessonsPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { QualityPage } from "../pages/QualityPage";
import { ReduxLabPage } from "../pages/ReduxLabPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "lessons", element: <LessonsPage /> },
      { path: "lessons/:slug", element: <LessonPage /> },
      { path: "hooks-lab", element: <HooksLabPage /> },
      { path: "redux-lab", element: <ReduxLabPage /> },
      { path: "architecture", element: <ArchitecturePage /> },
      { path: "quality", element: <QualityPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
