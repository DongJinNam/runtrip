import type { NearbyCourseSectionProps } from "../../types/home";
import { CourseCard } from "./CourseCard";

export function NearbyCourseSection({
  title,
  courses,
  isLoading,
  errorMessage,
  emptyTitle = "추천 코스가 없어요",
  emptyDescription = "다른 지역으로 탐색해보세요",
  showMoreButton,
  onClickCourse,
  onClickMore,
  onRetry,
}: NearbyCourseSectionProps) {
  return (
    <section style={styles.root}>
      <div style={styles.header}>
        <h2 style={styles.title}>{title}</h2>
        {showMoreButton ? (
          <button type="button" style={styles.moreButton} onClick={onClickMore}>
            더 보기
          </button>
        ) : null}
      </div>

      {isLoading ? <CourseCardSkeleton count={2} /> : null}

      {!isLoading && errorMessage ? (
        <SectionErrorState
          title="추천 코스를 불러오지 못했어요"
          description={errorMessage}
          retryLabel="다시 시도"
          onRetry={onRetry}
        />
      ) : null}

      {!isLoading && !errorMessage && courses.length === 0 ? (
        <SectionEmptyState title={emptyTitle} description={emptyDescription} />
      ) : null}

      {!isLoading && !errorMessage && courses.length > 0 ? (
        <div style={styles.list}>
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} onClick={onClickCourse} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function CourseCardSkeleton({ count = 2 }: { count?: number }) {
  return (
    <div style={styles.list}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} style={styles.skeletonCard} />
      ))}
    </div>
  );
}

function SectionEmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div style={styles.feedbackBox}>
      <strong>{title}</strong>
      <p style={styles.feedbackText}>{description}</p>
    </div>
  );
}

function SectionErrorState({
  title,
  description,
  retryLabel,
  onRetry,
}: {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
}) {
  return (
    <div style={styles.feedbackBox}>
      <strong>{title}</strong>
      {description ? <p style={styles.feedbackText}>{description}</p> : null}
      {retryLabel && onRetry ? (
        <button type="button" style={styles.retryButton} onClick={onRetry}>
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    fontSize: 18,
  },
  moreButton: {
    border: "none",
    backgroundColor: "transparent",
    color: "#1f6feb",
    fontWeight: 700,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  skeletonCard: {
    height: 204,
    borderRadius: 20,
    backgroundColor: "#eaeef2",
  },
  feedbackBox: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#ffffff",
    border: "1px solid #d8dee4",
  },
  feedbackText: {
    marginBottom: 0,
    color: "#57606a",
  },
  retryButton: {
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    backgroundColor: "#1f6feb",
    color: "#ffffff",
    fontWeight: 700,
  },
};
