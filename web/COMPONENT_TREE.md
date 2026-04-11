# RunTrip Web 화면용 컴포넌트 트리

## 1. 문서 목적

본 문서는 `WIREFRAME.md`를 기준으로 페이지별 컴포넌트 구조를 정리한다.  
추후 React 기준 구현을 염두에 두고, 재사용 가능한 공통 컴포넌트와 페이지 전용 섹션을 구분한다.

## 2. 공통 컴포넌트

### 2.1 레이아웃

- `AppShell`
- `Header`
- `BottomNavigation`
- `PageContainer`
- `Section`
- `StickyActionBar`

### 2.2 탐색 / 입력

- `SearchBar`
- `LocationInput`
- `SegmentedControl`
- `FilterChip`
- `FilterBar`
- `RangeSlider`
- `ThemeChip`
- `ToggleTabs`

### 2.3 카드 / 요약

- `CourseCard`
- `CourseSummaryCard`
- `LocationCard`
- `RewardStatusCard`
- `SpotCard`
- `RunSummaryCard`
- `ProfileCard`
- `LinkedServiceCard`

### 2.4 지도 / 데이터 시각화

- `MapView`
- `RoutePreviewMap`
- `LiveRunMap`
- `MapMarker`
- `SpotMarker`
- `ElevationChart`
- `PaceInfoRow`

### 2.5 리스트 / 피드

- `ThemeShortcutList`
- `CourseList`
- `SpotList`
- `RunHistoryList`
- `SavedCourseList`

### 2.6 상태 / 피드백

- `EmptyState`
- `LoadingState`
- `ErrorState`
- `Toast`
- `StatusBadge`

## 3. 페이지별 컴포넌트 트리

### 3.1 홈 화면

```text
HomePage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ SearchHeroSection
   │  │  ├─ SearchBar
   │  │  ├─ QuickActionButton
   │  │  └─ QuickActionButton
   │  ├─ ThemeShortcutSection
   │  │  └─ ThemeShortcutList
   │  │     └─ ThemeChip
   │  ├─ NearbyCourseSection
   │  │  ├─ SectionHeader
   │  │  └─ CourseList
   │  │     └─ CourseCard
   │  ├─ AICourseCtaSection
   │  │  ├─ SectionHeader
   │  │  ├─ DescriptionText
   │  │  └─ PrimaryButton
   │  ├─ PopularDestinationSection
   │  │  ├─ SectionHeader
   │  │  └─ LocationCarousel
   │  │     └─ LocationCard
   │  └─ RewardPromoSection
   │     └─ RewardStatusCard
   └─ BottomNavigation
```

### 3.2 탐색 화면

```text
ExplorePage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ FilterBar
   │  │  ├─ FilterChip
   │  │  ├─ FilterChip
   │  │  └─ FilterChip
   │  ├─ ToggleTabs
   │  ├─ ExploreContent
   │  │  ├─ RoutePreviewMap
   │  │  │  ├─ MapMarker
   │  │  │  └─ SpotMarker
   │  │  └─ CourseList
   │  │     └─ CourseCard
   │  └─ ResultSummaryBar
   └─ BottomNavigation
```

### 3.3 AI 코스 생성 화면

```text
AICourseCreatePage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ ProgressIndicator
   │  ├─ RouteInputSection
   │  │  ├─ LocationInput
   │  │  ├─ LocationInput
   │  │  └─ SegmentedControl
   │  ├─ ConditionFormSection
   │  │  ├─ RangeSlider
   │  │  ├─ RangeSlider
   │  │  └─ DifficultySelector
   │  │     └─ ThemeChip
   │  ├─ RunPurposeSection
   │  │  └─ PurposeChipGroup
   │  │     └─ ThemeChip
   │  ├─ RecommendationGuideCard
   │  └─ StickyActionBar
   │     └─ PrimaryButton
   └─ BottomNavigation
```

### 3.4 AI 코스 결과 화면

```text
AICourseResultPage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ CourseSummaryCard
   │  ├─ RoutePreviewMap
   │  ├─ SpotPreviewSection
   │  │  └─ SpotList
   │  │     └─ SpotCard
   │  ├─ AlternativeCourseSection
   │  │  └─ CourseList
   │  │     └─ CourseCard
   │  └─ StickyActionBar
   │     ├─ PrimaryButton
   │     └─ SecondaryButton
   └─ BottomNavigation
```

### 3.5 코스 상세 화면

```text
CourseDetailPage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ HeroMapSection
   │  │  └─ RoutePreviewMap
   │  ├─ CourseSummaryCard
   │  ├─ QuickTagRow
   │  │  └─ StatusBadge
   │  ├─ RecommendationReasonSection
   │  ├─ SpotSection
   │  │  └─ SpotList
   │  │     └─ SpotCard
   │  ├─ ScenicInfoSection
   │  ├─ RunningInfoSection
   │  │  ├─ SegmentDistanceList
   │  │  ├─ ElevationChart
   │  │  └─ PaceInfoRow
   │  ├─ SafetyInfoSection
   │  └─ StickyActionBar
   │     └─ PrimaryButton
   └─ BottomNavigation
```

### 3.6 러닝 진행 화면

```text
RunLivePage
└─ AppShell
   ├─ LiveRunMap
   │  ├─ MapMarker
   │  └─ SpotMarker
   ├─ LiveTopOverlay
   │  ├─ GhostButton
   │  ├─ GhostButton
   │  └─ GhostButton
   └─ LiveBottomPanel
      ├─ RunMetricGrid
      │  ├─ MetricCard
      │  ├─ MetricCard
      │  ├─ MetricCard
      │  └─ MetricCard
      ├─ NextSpotCard
      └─ RewardStatusCard
```

### 3.7 러닝 종료 결과 화면

```text
RunResultPage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ CompletionHeroSection
   │  ├─ RunSummaryCard
   │  ├─ VisitedSpotSection
   │  │  └─ SpotList
   │  │     └─ SpotCard
   │  ├─ RewardStatusCard
   │  ├─ MemoInputSection
   │  └─ ActionButtonGroup
   │     ├─ PrimaryButton
   │     ├─ SecondaryButton
   │     └─ SecondaryButton
   └─ BottomNavigation
```

### 3.8 기록 화면

```text
RunHistoryPage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ WeeklySummaryStrip
   │  ├─ ToggleTabs
   │  └─ RunHistoryList
   │     └─ RunHistoryItem
   └─ BottomNavigation
```

### 3.9 마이페이지

```text
MyPage
└─ AppShell
   ├─ Header
   ├─ PageContainer
   │  ├─ ProfileCard
   │  ├─ LinkedServiceSection
   │  │  └─ LinkedServiceCard
   │  ├─ SavedCourseSection
   │  │  └─ SavedCourseList
   │  │     └─ CourseCard
   │  ├─ PreferenceSection
   │  └─ MenuListSection
   │     └─ MenuListItem
   └─ BottomNavigation
```

## 4. 컴포넌트 책임 정리

### 4.1 핵심 재사용 컴포넌트

- `CourseCard`
  - 코스의 핵심 요약을 카드 형태로 표현
  - 사용 위치: 홈, 탐색, AI 대안 코스, 저장 코스

- `CourseSummaryCard`
  - 선택된 단일 코스의 상세 요약 제공
  - 사용 위치: AI 결과, 코스 상세

- `RewardStatusCard`
  - 연동 상태, 적립 가능 여부, 적립 결과를 표시
  - 사용 위치: 홈, 러닝 진행, 종료 결과, 마이페이지

- `RoutePreviewMap`
  - 읽기 전용 코스 미리보기 지도
  - 사용 위치: 탐색, AI 결과, 코스 상세

- `LiveRunMap`
  - 러닝 중 실시간 위치와 경로를 표시하는 지도
  - 사용 위치: 러닝 진행

### 4.2 페이지 전용 섹션 컴포넌트

- `SearchHeroSection`
- `NearbyCourseSection`
- `AICourseCtaSection`
- `RouteInputSection`
- `ConditionFormSection`
- `RecommendationReasonSection`
- `ScenicInfoSection`
- `SafetyInfoSection`
- `LiveBottomPanel`
- `WeeklySummaryStrip`

## 5. 상태 기준 컴포넌트 분리 제안

- 서버 데이터 의존이 큰 컴포넌트
  - `NearbyCourseSection`
  - `AlternativeCourseSection`
  - `RunHistoryList`
  - `LinkedServiceSection`

- 클라이언트 상태 의존이 큰 컴포넌트
  - `FilterBar`
  - `ConditionFormSection`
  - `LiveBottomPanel`
  - `MemoInputSection`

- 지도 SDK 의존 컴포넌트
  - `MapView`
  - `RoutePreviewMap`
  - `LiveRunMap`

## 6. 구현 우선순위

### P0 컴포넌트

- `AppShell`
- `Header`
- `BottomNavigation`
- `SearchBar`
- `CourseCard`
- `CourseSummaryCard`
- `FilterBar`
- `RoutePreviewMap`
- `RewardStatusCard`
- `StickyActionBar`

### P1 컴포넌트

- `SpotList`
- `SpotCard`
- `ElevationChart`
- `RunHistoryItem`
- `LinkedServiceCard`

### P2 컴포넌트

- `LocationCarousel`
- `MemoInputSection`
- `MenuListItem`

## 7. 다음 단계 제안

다음으로 진행하기 좋은 작업은 아래 두 가지다.

1. 페이지별 low-fidelity 텍스트 와이어프레임을 더 세밀하게 확장
2. React 기준 폴더 구조와 컴포넌트 파일 스캐폴딩 초안 작성
