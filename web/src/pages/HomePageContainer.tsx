import { HomePage } from "../components/home/HomePage";
import type { HomePageViewModel } from "../types/home";

const mockHomeViewModel: HomePageViewModel = {
  header: {
    brandName: "RunTrip",
    currentLocationName: "서울 종로구",
    rightActionType: "notification",
  },
  hero: {
    title: "오늘 어디를 뛰어볼까요?",
    description: "지금 위치나 목적지를 기준으로 러닝 코스를 추천해요",
    placeholder: "지역, 숙소, 관광지 검색",
    helperText: "위치를 허용하면 내 주변 러닝 코스를 바로 추천해드려요",
  },
  quickActions: {
    primaryActionLabel: "내 주변에서 뛰기",
    secondaryActionLabel: "AI 코스 만들기",
  },
  themeSection: {
    title: "테마로 찾기",
    themes: [
      { id: "river", label: "강변" },
      { id: "park", label: "공원" },
      { id: "night", label: "야경" },
      { id: "photo", label: "포토 스팟" },
      { id: "tour", label: "관광지 연결" },
      { id: "beginner", label: "초보 추천" },
    ],
  },
  nearbyCourseSection: {
    title: "지금 뛰기 좋은 코스",
    courses: [
      {
        id: "course-1",
        title: "한강 야경 5K",
        distanceKm: 5.2,
        estimatedMinutes: 34,
        difficulty: "easy",
        areaName: "여의도",
        tags: [
          { id: "tag-night", label: "야경" },
          { id: "tag-river", label: "강변" },
          { id: "tag-photo", label: "포토 스팟" },
        ],
      },
      {
        id: "course-2",
        title: "경복궁-북촌 러닝",
        distanceKm: 6.8,
        estimatedMinutes: 48,
        difficulty: "medium",
        areaName: "종로",
        tags: [
          { id: "tag-tour", label: "관광지" },
          { id: "tag-alley", label: "골목 뷰" },
          { id: "tag-morning", label: "아침 추천" },
        ],
      },
    ],
  },
  aiCourseSection: {
    title: "AI 코스로 바로 만들기",
    description: "숙소에서 관광지까지, 뛰기 좋은 길을 추천해드려요",
    ctaLabel: "목적지까지 코스 만들기",
    emphasisText: "원하는 거리와 분위기에 맞춰 코스를 만들어보세요",
  },
  popularDestinationSection: {
    title: "인기 러닝 여행지",
    destinations: [
      { id: "seoul", name: "서울", subtitle: "도심 러닝", tags: ["야경", "관광"] },
      { id: "busan", name: "부산", subtitle: "해변 러닝", tags: ["바다", "일출"] },
      { id: "jeju", name: "제주", subtitle: "자연 러닝", tags: ["오름", "해안"] },
      { id: "gangneung", name: "강릉", subtitle: "감성 러닝", tags: ["바다", "카페"] },
    ],
  },
  rewardSection: {
    title: "리워드 연동",
    summary: {
      isConnected: false,
      connectedServices: [],
      pendingPointText: "러닝 완료 시 예상 적립 포인트 120P",
      description: "토스 / 캐시워크 연동으로 러닝 포인트를 쌓아보세요",
    },
    ctaLabel: "연동 상태 보기",
  },
};

export function HomePageContainer() {
  const viewModel = mockHomeViewModel;

  return (
    <HomePage
      currentLocation={{
        id: "current-seoul-jongro",
        name: viewModel.header.currentLocationName ?? "위치 설정",
        latitude: 37.5729,
        longitude: 126.9794,
      }}
      searchPlaceholder={viewModel.hero.placeholder}
      themes={viewModel.themeSection.themes}
      nearbyCourses={viewModel.nearbyCourseSection.courses}
      popularDestinations={viewModel.popularDestinationSection.destinations}
      rewardSummary={viewModel.rewardSection.summary}
      isFirstVisit
      isLocationPermissionGranted={false}
      isNearbyCoursesLoading={viewModel.nearbyCourseSection.isLoading}
      nearbyCoursesError={viewModel.nearbyCourseSection.errorMessage}
      onClickSearch={() => console.log("search")}
      onClickCurrentLocation={() => console.log("location")}
      onClickNotification={() => console.log("notification")}
      onClickRunNearby={() => console.log("run nearby")}
      onClickCreateAICourse={() => console.log("create ai course")}
      onClickTheme={(themeId) => console.log("theme", themeId)}
      onClickCourse={(courseId) => console.log("course", courseId)}
      onClickMoreCourses={() => console.log("more courses")}
      onClickDestination={(destinationId) => console.log("destination", destinationId)}
      onClickRewardStatus={() => console.log("reward")}
      onRetryNearbyCourses={() => console.log("retry nearby courses")}
    />
  );
}
