import { useNavigate, useParams } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function CourseDetailPage() {
  const navigate = useNavigate();
  const { courseId } = useParams();

  return (
    <AppShell
      activeTab="run"
      onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}
    >
      <FeaturePanel
        eyebrow="Course Detail"
        title={courseId ? `${courseId} 코스 상세` : "코스 상세"}
        description="거리, 예상 시간, 풍경, 주요 스팟, 안전 정보를 담는 상세 페이지 초기 영역입니다."
        actionLabel="홈으로 돌아가기"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
