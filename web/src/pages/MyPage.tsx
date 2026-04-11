import { useNavigate } from "react-router-dom";
import { FeaturePanel } from "../components/common/FeaturePanel";
import { AppShell } from "../components/layout/AppShell";

export function MyPage() {
  const navigate = useNavigate();

  return (
    <AppShell activeTab="my" onChangeTab={(tab) => navigate(tab === "home" ? "/" : `/${tab}`)}>
      <FeaturePanel
        eyebrow="My"
        title="마이페이지"
        description="연동 계정 상태, 저장한 코스, 선호 설정을 담는 개인화 화면 초기 구성입니다."
        actionLabel="홈으로 이동"
        onClickAction={() => navigate("/")}
      />
    </AppShell>
  );
}
