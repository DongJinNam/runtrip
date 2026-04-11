import { useNavigate } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function AICourseCreatePage() {
  const navigate = useNavigate();

  return (
    <AppShell
      activeTab="run"
      onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}
    >
      <FeaturePanel
        eyebrow="AI Course"
        title="AI 코스 생성 화면"
        description="출발지, 도착지, 거리, 분위기를 받아 러닝 코스를 생성하는 화면입니다. 현재는 초기 동선만 연결되어 있습니다."
        actionLabel="홈으로 돌아가기"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
