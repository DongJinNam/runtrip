import { useNavigate } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function RunPage() {
  const navigate = useNavigate();

  return (
    <AppShell activeTab="run" onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}>
      <FeaturePanel
        eyebrow="Run"
        title="러닝 진행 화면"
        description="실시간 위치, 거리, 시간, 리워드 상태를 보여주는 러닝 전용 화면입니다. 이후 지도와 위치 추적을 붙일 수 있도록 기본 라우트만 먼저 구성했습니다."
        actionLabel="홈으로 이동"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
