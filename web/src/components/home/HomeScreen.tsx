import type { HomePageProps } from "../../types/home";
import { LocationCard } from "./LocationCard";
import { CourseCard } from "./CourseCard";
import { SearchBar } from "./SearchBar";
import { ThemeChip } from "./ThemeChip";
import { RewardStatusCard } from "./RewardStatusCard";
import { AppHeader } from "../layout/AppHeader";
import { AppShell } from "../layout/AppShell";
import { SectionHeader } from "../common/SectionHeader";

export function HomeScreen({
  viewModel,
  currentLocation,
  locationStatus = "idle",
  isFirstVisit,
  isLocationPermissionGranted,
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
  onChangeTab,
}: HomePageProps) {
  const heroHelperText =
    isFirstVisit && !isLocationPermissionGranted
      ? "위치를 허용하면 내 주변 러닝 코스를 바로 추천해드려요"
      : viewModel.hero.helperText ?? viewModel.hero.description;

  const nearbySection = viewModel.nearbyCourseSection;

  return (
    <AppShell activeTab="home" onChangeTab={onChangeTab}>
      <AppHeader
        brandName={viewModel.header.brandName}
        currentLocationName={currentLocation?.name ?? viewModel.header.currentLocationName}
        showLocationBadge
        rightActionType={viewModel.header.rightActionType}
        locationStatus={locationStatus}
        onClickLocation={onClickCurrentLocation}
        onClickRightAction={onClickNotification}
      />

      <main style={styles.main}>
        <section style={styles.hero}>
          <div style={styles.heroKicker}>러닝 여행 큐레이션</div>
          <h1 style={styles.heroTitle}>{viewModel.hero.title}</h1>
          <p style={styles.heroDescription}>{viewModel.hero.description}</p>
          <SearchBar
            placeholder={viewModel.hero.placeholder}
            readOnly
            onClick={onClickSearch}
          />
          <p style={styles.heroHelper}>{heroHelperText}</p>
        </section>

        <section style={styles.actionRow}>
          <button type="button" style={styles.primaryCta} onClick={onClickRunNearby}>
            {viewModel.quickActions.primaryActionLabel}
          </button>
          <button type="button" style={styles.secondaryCta} onClick={onClickCreateAICourse}>
            {viewModel.quickActions.secondaryActionLabel}
          </button>
        </section>

        <section style={styles.section}>
          <SectionHeader title={viewModel.themeSection.title} />
          <div style={styles.horizontalList}>
            {viewModel.themeSection.themes.map((theme) => (
              <ThemeChip key={theme.id} {...theme} onClick={onClickTheme} />
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <SectionHeader
            title={nearbySection.title}
            actionLabel="더 보기"
            onClickAction={onClickMoreCourses}
          />
          {nearbySection.errorMessage ? (
            <div style={styles.messageCard}>
              <strong>추천 코스를 불러오지 못했어요</strong>
              <p style={styles.messageText}>{nearbySection.errorMessage}</p>
              <button type="button" style={styles.messageButton} onClick={onRetryNearbyCourses}>
                다시 시도
              </button>
            </div>
          ) : nearbySection.courses.length > 0 ? (
            <div style={styles.cardColumn}>
              {nearbySection.courses.map((course) => (
                <CourseCard key={course.id} {...course} onClick={onClickCourse} />
              ))}
            </div>
          ) : (
            <div style={styles.messageCard}>
              <strong>{nearbySection.emptyTitle}</strong>
              <p style={styles.messageText}>{nearbySection.emptyDescription}</p>
            </div>
          )}
        </section>

        <section style={styles.aiCard}>
          <div style={styles.aiEyebrow}>AI Course</div>
          <h2 style={styles.aiTitle}>{viewModel.aiCourseSection.title}</h2>
          <p style={styles.aiText}>{viewModel.aiCourseSection.description}</p>
          {viewModel.aiCourseSection.emphasisText ? (
            <p style={styles.aiSubText}>{viewModel.aiCourseSection.emphasisText}</p>
          ) : null}
          <button type="button" style={styles.aiButton} onClick={onClickCreateAICourse}>
            {viewModel.aiCourseSection.ctaLabel}
          </button>
        </section>

        <section style={styles.section}>
          <SectionHeader title={viewModel.popularDestinationSection.title} />
          <div style={styles.horizontalList}>
            {viewModel.popularDestinationSection.destinations.map((destination) => (
              <LocationCard
                key={destination.id}
                {...destination}
                onClick={onClickDestination}
              />
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <SectionHeader title={viewModel.rewardSection.title} />
          <RewardStatusCard
            title="토스 / 캐시워크 연동"
            description={viewModel.rewardSection.summary.description}
            isConnected={viewModel.rewardSection.summary.isConnected}
            connectedServices={viewModel.rewardSection.summary.connectedServices}
            pendingPointText={viewModel.rewardSection.summary.pendingPointText}
            ctaLabel={viewModel.rewardSection.ctaLabel}
            onClick={onClickRewardStatus}
          />
        </section>
      </main>
    </AppShell>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    padding: "16px 16px 28px",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 24,
    borderRadius: 28,
    background:
      "radial-gradient(circle at top left, rgba(42, 122, 226, 0.18), transparent 42%), linear-gradient(135deg, #f6efe2 0%, #edf4ff 100%)",
    boxShadow: "0 18px 48px rgba(15, 23, 42, 0.08)",
  },
  heroKicker: {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.08em",
    color: "#0f6cbd",
    textTransform: "uppercase",
  },
  heroTitle: {
    margin: 0,
    fontSize: 32,
    lineHeight: 1.05,
    letterSpacing: "-0.04em",
  },
  heroDescription: {
    margin: 0,
    color: "#475467",
  },
  heroHelper: {
    margin: 0,
    color: "#5d6878",
    fontSize: 13,
  },
  actionRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  primaryCta: {
    border: "none",
    borderRadius: 20,
    padding: "16px 14px",
    backgroundColor: "#111827",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryCta: {
    border: "1px solid #d0d7de",
    borderRadius: 20,
    padding: "16px 14px",
    backgroundColor: "#ffffff",
    color: "#111827",
    fontWeight: 700,
    cursor: "pointer",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  horizontalList: {
    display: "flex",
    gap: 12,
    overflowX: "auto",
    paddingBottom: 4,
  },
  cardColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  messageCard: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    border: "1px solid #d8dee4",
  },
  messageText: {
    margin: 0,
    color: "#57606a",
  },
  messageButton: {
    alignSelf: "flex-start",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    backgroundColor: "#0f6cbd",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  aiCard: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 22,
    borderRadius: 24,
    background: "linear-gradient(135deg, #e8f6ec 0%, #edf6ff 100%)",
  },
  aiEyebrow: {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.08em",
    color: "#1d7c46",
    textTransform: "uppercase",
  },
  aiTitle: {
    margin: 0,
    fontSize: 22,
  },
  aiText: {
    margin: 0,
  },
  aiSubText: {
    margin: 0,
    color: "#2f6f44",
    fontWeight: 600,
  },
  aiButton: {
    alignSelf: "flex-start",
    border: "none",
    borderRadius: 999,
    padding: "12px 16px",
    backgroundColor: "#2f6f44",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
};
