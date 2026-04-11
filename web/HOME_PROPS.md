# RunTrip 홈 화면 컴포넌트 Props 초안

## 1. 문서 목적

본 문서는 `HOME_LOFI.md`를 기준으로 홈 화면 구성 컴포넌트의 props 초안을 정리한다.  
React 컴포넌트 구현 전, 데이터 구조와 컴포넌트 책임을 명확히 하는 목적이다.

## 2. 설계 원칙

- 홈 화면은 섹션 조합형 페이지로 본다.
- 각 섹션은 가능한 한 표시 책임만 갖고, 데이터 fetching 책임은 페이지 컨테이너가 가진다.
- props는 MVP 기준으로 최소 필드부터 정의한다.
- 향후 API 응답과 바로 연결하기 쉬운 형태를 우선한다.

## 3. 페이지 루트 기준 데이터 흐름

```text
HomePageContainer
  -> fetch home data
  -> map api response to view model
  -> pass props to HomePage

HomePage
  -> render Header
  -> render HeroSearchSection
  -> render QuickActionButtonRow
  -> render ThemeShortcutSection
  -> render NearbyCourseSection
  -> render AICourseCtaSection
  -> render PopularDestinationSection
  -> render RewardPromoSection
  -> render BottomNavigation
```

## 4. 공통 타입 초안

```ts
type Nullable<T> = T | null;

type LocationSummary = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

type ThemeItem = {
  id: string;
  label: string;
  icon?: string;
  selected?: boolean;
};

type CourseTag = {
  id: string;
  label: string;
};

type CourseSummary = {
  id: string;
  title: string;
  distanceKm: number;
  estimatedMinutes: number;
  difficulty: "easy" | "medium" | "hard";
  areaName: string;
  thumbnailUrl?: string;
  tags: CourseTag[];
};

type DestinationSummary = {
  id: string;
  name: string;
  subtitle?: string;
  thumbnailUrl?: string;
  tags?: string[];
};

type RewardSummary = {
  isConnected: boolean;
  connectedServices: Array<"toss" | "cashwalk">;
  pendingPointText?: string;
  description: string;
};
```

## 5. 페이지 단위 Props

### 5.1 `HomePage`

역할:
- 홈 화면 전체 조립

```ts
type HomePageProps = {
  currentLocation: Nullable<LocationSummary>;
  searchPlaceholder?: string;
  themes: ThemeItem[];
  nearbyCourses: CourseSummary[];
  popularDestinations: DestinationSummary[];
  rewardSummary: RewardSummary;
  isFirstVisit?: boolean;
  isLocationPermissionGranted?: boolean;
  isNearbyCoursesLoading?: boolean;
  nearbyCoursesError?: string;
  onClickSearch: () => void;
  onClickCurrentLocation: () => void;
  onClickNotification: () => void;
  onClickRunNearby: () => void;
  onClickCreateAICourse: () => void;
  onClickTheme: (themeId: string) => void;
  onClickCourse: (courseId: string) => void;
  onClickMoreCourses: () => void;
  onClickDestination: (destinationId: string) => void;
  onClickRewardStatus: () => void;
  onRetryNearbyCourses: () => void;
};
```

## 6. 레이아웃 컴포넌트 Props

### 6.1 `Header`

```ts
type HeaderProps = {
  brandName: string;
  currentLocationName?: string;
  showLocationBadge?: boolean;
  rightActionType?: "notification" | "profile";
  onClickLocation: () => void;
  onClickRightAction: () => void;
};
```

설명:
- `currentLocationName`이 없으면 `위치 설정` 같은 기본 텍스트를 보여줄 수 있다.

### 6.2 `BottomNavigation`

```ts
type BottomNavigationProps = {
  activeTab: "home" | "explore" | "run" | "history" | "my";
  onChangeTab: (tab: "home" | "explore" | "run" | "history" | "my") => void;
};
```

## 7. 섹션 컴포넌트 Props

### 7.1 `HeroSearchSection`

역할:
- 서비스 핵심 메시지와 검색 진입 제공

```ts
type HeroSearchSectionProps = {
  title: string;
  description: string;
  placeholder: string;
  isFirstVisit?: boolean;
  isLocationPermissionGranted?: boolean;
  helperText?: string;
  onClickSearch: () => void;
};
```

예시 값:
- `title`: `오늘 어디를 뛰어볼까요?`
- `description`: `지금 위치나 목적지를 기준으로 러닝 코스를 추천해요`

### 7.2 `QuickActionButtonRow`

```ts
type QuickActionButtonRowProps = {
  primaryActionLabel: string;
  secondaryActionLabel: string;
  onClickPrimaryAction: () => void;
  onClickSecondaryAction: () => void;
};
```

예시 값:
- `primaryActionLabel`: `내 주변에서 뛰기`
- `secondaryActionLabel`: `AI 코스 만들기`

### 7.3 `ThemeShortcutSection`

```ts
type ThemeShortcutSectionProps = {
  title: string;
  themes: ThemeItem[];
  onClickTheme: (themeId: string) => void;
};
```

### 7.4 `NearbyCourseSection`

역할:
- 홈 화면 핵심 추천 코스 리스트 표시

```ts
type NearbyCourseSectionProps = {
  title: string;
  courses: CourseSummary[];
  isLoading?: boolean;
  errorMessage?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  showMoreButton?: boolean;
  onClickCourse: (courseId: string) => void;
  onClickMore: () => void;
  onRetry: () => void;
};
```

상태 처리:
- `isLoading`이면 스켈레톤 카드 표시
- `errorMessage`가 있으면 에러 UI 표시
- `courses.length === 0`이면 empty UI 표시

### 7.5 `AICourseCtaSection`

```ts
type AICourseCtaSectionProps = {
  title: string;
  description: string;
  ctaLabel: string;
  emphasisText?: string;
  onClickCta: () => void;
};
```

예시 값:
- `title`: `AI 코스로 바로 만들기`
- `ctaLabel`: `목적지까지 코스 만들기`

### 7.6 `PopularDestinationSection`

```ts
type PopularDestinationSectionProps = {
  title: string;
  destinations: DestinationSummary[];
  isLoading?: boolean;
  onClickDestination: (destinationId: string) => void;
};
```

### 7.7 `RewardPromoSection`

```ts
type RewardPromoSectionProps = {
  title: string;
  summary: RewardSummary;
  ctaLabel: string;
  onClickCta: () => void;
};
```

## 8. 카드 / 아이템 컴포넌트 Props

### 8.1 `SearchBar`

```ts
type SearchBarProps = {
  placeholder: string;
  value?: string;
  readOnly?: boolean;
  onClick?: () => void;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
};
```

메모:
- 홈 화면에서는 `readOnly: true`로 두고 검색 화면 진입 트리거로 쓰는 방식이 자연스럽다.

### 8.2 `ThemeChip`

```ts
type ThemeChipProps = {
  id: string;
  label: string;
  icon?: string;
  selected?: boolean;
  onClick: (id: string) => void;
};
```

### 8.3 `CourseCard`

```ts
type CourseCardProps = {
  id: string;
  title: string;
  distanceKm: number;
  estimatedMinutes: number;
  difficulty: "easy" | "medium" | "hard";
  areaName: string;
  thumbnailUrl?: string;
  tags: CourseTag[];
  onClick: (courseId: string) => void;
};
```

메모:
- `tags`는 최대 3개 정도만 노출하는 쪽이 홈 카드 밀도에 적합하다.

### 8.4 `LocationCard`

```ts
type LocationCardProps = {
  id: string;
  name: string;
  subtitle?: string;
  thumbnailUrl?: string;
  tags?: string[];
  onClick: (destinationId: string) => void;
};
```

### 8.5 `RewardStatusCard`

```ts
type RewardStatusCardProps = {
  isConnected: boolean;
  connectedServices: Array<"toss" | "cashwalk">;
  title?: string;
  description: string;
  pendingPointText?: string;
  ctaLabel?: string;
  onClick?: () => void;
};
```

## 9. 상태 컴포넌트 Props

### 9.1 `CourseCardSkeleton`

```ts
type CourseCardSkeletonProps = {
  count?: number;
};
```

### 9.2 `SectionEmptyState`

```ts
type SectionEmptyStateProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  onClickCta?: () => void;
};
```

### 9.3 `SectionErrorState`

```ts
type SectionErrorStateProps = {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
};
```

## 10. 컨테이너 레벨 View Model 예시

홈 화면에서 API 응답을 그대로 넘기기보다, 아래처럼 뷰 모델로 가공해서 넘기는 방식이 구현에 안정적이다.

```ts
type HomePageViewModel = {
  header: {
    brandName: string;
    currentLocationName?: string;
    rightActionType: "notification" | "profile";
  };
  hero: {
    title: string;
    description: string;
    placeholder: string;
    helperText?: string;
  };
  quickActions: {
    primaryActionLabel: string;
    secondaryActionLabel: string;
  };
  themeSection: {
    title: string;
    themes: ThemeItem[];
  };
  nearbyCourseSection: {
    title: string;
    courses: CourseSummary[];
    isLoading?: boolean;
    errorMessage?: string;
  };
  aiCourseSection: {
    title: string;
    description: string;
    ctaLabel: string;
  };
  popularDestinationSection: {
    title: string;
    destinations: DestinationSummary[];
  };
  rewardSection: {
    title: string;
    summary: RewardSummary;
    ctaLabel: string;
  };
};
```

## 11. 구현 시 주의점

- 페이지 컴포넌트가 너무 많은 원시값을 직접 들고 있지 않도록 섹션 단위 props로 묶는 것이 좋다.
- `CourseCard`, `RewardStatusCard`, `ThemeChip`은 홈 외 화면에서도 재사용될 가능성이 높아 초기에 범용성을 고려해야 한다.
- 위치 권한 상태와 추천 API 상태는 별도 분리해서 관리하는 것이 안전하다.
- 홈 화면 검색창은 입력형보다 "탐색 화면 진입용 CTA" 성격이 강하다.

## 12. 다음 단계 제안

다음으로 이어가기 좋은 작업은 아래 두 가지다.

1. 위 props 초안을 TypeScript 인터페이스 파일 형태로 실제 코드 스캐폴딩
2. 홈 화면 컴포넌트 마크업 구조를 React 기준으로 생성
