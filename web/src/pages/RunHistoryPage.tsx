import { useNavigate } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function RunHistoryPage() {
  const navigate = useNavigate();

  return (
    <AppShell
      activeTab="history"
      onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}
    >
      <FeaturePanel
        eyebrow="History"
        title="기록 화면"
        description="이번 주 러닝 기록, 누적 거리, 포인트 적립 내역을 담는 기록 화면 초기 구성입니다."
        actionLabel="홈으로 이동"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
