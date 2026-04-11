import { useNavigate } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function ExplorePage() {
  const navigate = useNavigate();

  return (
    <AppShell
      activeTab="explore"
      onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}
    >
      <FeaturePanel
        eyebrow="Explore"
        title="테마 기반 탐색 화면"
        description="강변, 공원, 야경 같은 조건으로 러닝 코스를 비교하는 화면입니다. 다음 단계에서 지도와 필터를 연결할 수 있게 초기 구조를 열어두었습니다."
        actionLabel="홈으로 이동"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
