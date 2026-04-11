import type { HomePageProps } from "../../types/home";
import { BottomNavigation } from "../layout/BottomNavigation";
import { Header } from "../layout/Header";
import { AICourseCtaSection } from "./AICourseCtaSection";
import { HeroSearchSection } from "./HeroSearchSection";
import { NearbyCourseSection } from "./NearbyCourseSection";
import { PopularDestinationSection } from "./PopularDestinationSection";
import { QuickActionButtonRow } from "./QuickActionButtonRow";
import { RewardPromoSection } from "./RewardPromoSection";
import { ThemeShortcutSection } from "./ThemeShortcutSection";

export function HomePage({
  currentLocation,
  searchPlaceholder = "지역, 숙소, 관광지 검색",
  themes,
  nearbyCourses,
  popularDestinations,
  rewardSummary,
  isFirstVisit,
  isLocationPermissionGranted,
  isNearbyCoursesLoading,
  nearbyCoursesError,
  onClickSearch,
  onClickCurrentLocation,
  onClickNotification,
  onClickRunNearby,
  onClickCreateAICourse,
  onClickTheme,
  onClickCourse,
  onClickMoreCourses,
  onClickDestination,
  onClickRewardStatus,
  onRetryNearbyCourses,
}: HomePageProps) {
  const heroHelperText =
    isFirstVisit && !isLocationPermissionGranted
      ? "위치를 허용하면 내 주변 러닝 코스를 바로 추천해드려요"
      : "지금 위치나 목적지를 기준으로 러닝 코스를 추천해요";

  return (
    <div style={styles.page}>
      <Header
        brandName="RunTrip"
        currentLocationName={currentLocation?.name}
        showLocationBadge
        rightActionType="notification"
        onClickLocation={onClickCurrentLocation}
        onClickRightAction={onClickNotification}
      />

      <main style={styles.main}>
        <HeroSearchSection
          title="오늘 어디를 뛰어볼까요?"
          description="지금 위치나 목적지를 기준으로 러닝 코스를 추천해요"
          placeholder={searchPlaceholder}
          isFirstVisit={isFirstVisit}
          isLocationPermissionGranted={isLocationPermissionGranted}
          helperText={heroHelperText}
          onClickSearch={onClickSearch}
        />

        <QuickActionButtonRow
          primaryActionLabel="내 주변에서 뛰기"
          secondaryActionLabel="AI 코스 만들기"
          onClickPrimaryAction={onClickRunNearby}
          onClickSecondaryAction={onClickCreateAICourse}
        />

        <ThemeShortcutSection
          title="테마로 찾기"
          themes={themes}
          onClickTheme={onClickTheme}
        />

        <NearbyCourseSection
          title="지금 뛰기 좋은 코스"
          courses={nearbyCourses}
          isLoading={isNearbyCoursesLoading}
          errorMessage={nearbyCoursesError}
          emptyTitle="주변 추천이 아직 없어요"
          emptyDescription="목적지를 정해서 AI 코스를 먼저 만들어볼까요?"
          showMoreButton
          onClickCourse={onClickCourse}
          onClickMore={onClickMoreCourses}
          onRetry={onRetryNearbyCourses}
        />

        <AICourseCtaSection
          title="AI 코스로 바로 만들기"
          description="숙소에서 관광지까지, 뛰기 좋은 길을 추천해드려요"
          ctaLabel="목적지까지 코스 만들기"
          emphasisText="원하는 거리와 분위기에 맞춰 코스를 만들어보세요"
          onClickCta={onClickCreateAICourse}
        />

        <PopularDestinationSection
          title="인기 러닝 여행지"
          destinations={popularDestinations}
          onClickDestination={onClickDestination}
        />

        <RewardPromoSection
          title="리워드 연동"
          summary={rewardSummary}
          ctaLabel="연동 상태 보기"
          onClickCta={onClickRewardStatus}
        />
      </main>

      <BottomNavigation activeTab="home" onChangeTab={() => {}} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: "0 auto",
    maxWidth: 480,
    minHeight: "100vh",
    backgroundColor: "#f7f7f2",
    color: "#1f2328",
    display: "flex",
    flexDirection: "column",
  },
  main: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "16px 16px 96px",
  },
};
