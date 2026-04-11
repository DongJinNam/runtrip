export type Nullable<T> = T | null;

export type AppTab = "home" | "explore" | "run" | "history" | "my";
export type Difficulty = "easy" | "medium" | "hard";
export type RightActionType = "notification" | "profile";
export type RewardService = "toss" | "cashwalk";
export type LocationStatus = "idle" | "loading" | "success" | "error";

export type LocationSummary = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
};

export type ThemeItem = {
  id: string;
  label: string;
  icon?: string;
  selected?: boolean;
};

export type CourseTag = {
  id: string;
  label: string;
};

export type CourseSummary = {
  id: string;
  title: string;
  distanceKm: number;
  estimatedMinutes: number;
  difficulty: Difficulty;
  areaName: string;
  thumbnailUrl?: string;
  tags: CourseTag[];
};

export type DestinationSummary = {
  id: string;
  name: string;
  subtitle?: string;
  thumbnailUrl?: string;
  tags?: string[];
};

export type RewardSummary = {
  isConnected: boolean;
  connectedServices: RewardService[];
  pendingPointText?: string;
  description: string;
};

export type HeaderProps = {
  brandName: string;
  currentLocationName?: string;
  showLocationBadge?: boolean;
  rightActionType?: RightActionType;
  locationStatus?: LocationStatus;
  onClickLocation: () => void;
  onClickRightAction: () => void;
};

export type BottomNavigationProps = {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
};

export type AppShellProps = {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  children: React.ReactNode;
};

export type HeroSearchSectionProps = {
  title: string;
  description: string;
  placeholder: string;
  isFirstVisit?: boolean;
  isLocationPermissionGranted?: boolean;
  helperText?: string;
  onClickSearch: () => void;
};

export type QuickActionButtonRowProps = {
  primaryActionLabel: string;
  secondaryActionLabel: string;
  onClickPrimaryAction: () => void;
  onClickSecondaryAction: () => void;
};

export type ThemeShortcutSectionProps = {
  title: string;
  themes: ThemeItem[];
  onClickTheme: (themeId: string) => void;
};

export type NearbyCourseSectionProps = {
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

export type AICourseCtaSectionProps = {
  title: string;
  description: string;
  ctaLabel: string;
  emphasisText?: string;
  onClickCta: () => void;
};

export type PopularDestinationSectionProps = {
  title: string;
  destinations: DestinationSummary[];
  isLoading?: boolean;
  onClickDestination: (destinationId: string) => void;
};

export type RewardPromoSectionProps = {
  title: string;
  summary: RewardSummary;
  ctaLabel: string;
  onClickCta: () => void;
};

export type SearchBarProps = {
  placeholder: string;
  value?: string;
  readOnly?: boolean;
  onClick?: () => void;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
};

export type ThemeChipProps = {
  id: string;
  label: string;
  icon?: string;
  selected?: boolean;
  onClick: (id: string) => void;
};

export type CourseCardProps = {
  id: string;
  title: string;
  distanceKm: number;
  estimatedMinutes: number;
  difficulty: Difficulty;
  areaName: string;
  thumbnailUrl?: string;
  tags: CourseTag[];
  onClick: (courseId: string) => void;
};

export type LocationCardProps = {
  id: string;
  name: string;
  subtitle?: string;
  thumbnailUrl?: string;
  tags?: string[];
  onClick: (destinationId: string) => void;
};

export type RewardStatusCardProps = {
  isConnected: boolean;
  connectedServices: RewardService[];
  title?: string;
  description: string;
  pendingPointText?: string;
  ctaLabel?: string;
  onClick?: () => void;
};

export type HomePageViewModel = {
  header: {
    brandName: string;
    currentLocationName?: string;
    rightActionType: RightActionType;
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
    emptyTitle?: string;
    emptyDescription?: string;
  };
  aiCourseSection: {
    title: string;
    description: string;
    ctaLabel: string;
    emphasisText?: string;
  };
  popularDestinationSection: {
    title: string;
    destinations: DestinationSummary[];
    isLoading?: boolean;
  };
  rewardSection: {
    title: string;
    summary: RewardSummary;
    ctaLabel: string;
  };
};

export type HomePageProps = {
  viewModel: HomePageViewModel;
  currentLocation: Nullable<LocationSummary>;
  locationStatus?: LocationStatus;
  isFirstVisit?: boolean;
  isLocationPermissionGranted?: boolean;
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
  onChangeTab: (tab: AppTab) => void;
};
