type CourseApiResponse = {
  id: string;
  name: string;
  distance_km: number;
  estimated_minutes: number;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
};

type CourseCardViewModel = {
  id: string;
  title: string;
  metaText: string;
  badgeText: string;
  tags: Array<{ id: string; label: string }>;
};

export function mapCourseToCardViewModel(
  course: CourseApiResponse,
): CourseCardViewModel {
  const difficultyMap = {
    easy: "쉬움",
    medium: "보통",
    hard: "어려움",
  };

  return {
    id: course.id,
    title: course.name,
    metaText: `${course.distance_km.toFixed(1)}km · ${course.estimated_minutes}분`,
    badgeText: difficultyMap[course.difficulty],
    tags: course.tags.map((tag) => ({
      id: tag,
      label: tag,
    })),
  };
}
