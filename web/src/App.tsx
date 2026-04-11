import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AICourseCreatePage } from "./pages/AICourseCreatePage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { ExplorePage } from "./pages/ExplorePage";
import { HomeRoute } from "./pages/HomeRoute";
import { MyPage } from "./pages/MyPage";
import { RunHistoryPage } from "./pages/RunHistoryPage";
import { RunPage } from "./pages/RunPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/run" element={<RunPage />} />
        <Route path="/history" element={<RunHistoryPage />} />
        <Route path="/my" element={<MyPage />} />
        <Route path="/ai-course" element={<AICourseCreatePage />} />
        <Route path="/course/:courseId" element={<CourseDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
