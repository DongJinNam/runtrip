import type { CourseCardProps } from "../../types/home";

const difficultyLabel = {
  easy: "쉬움",
  medium: "보통",
  hard: "어려움",
};

export function CourseCard({
  id,
  title,
  distanceKm,
  estimatedMinutes,
  difficulty,
  areaName,
  tags,
  onClick,
}: CourseCardProps) {
  return (
    <button type="button" style={styles.card} onClick={() => onClick(id)}>
      <div style={styles.imagePlaceholder} />
      <div style={styles.body}>
        <div style={styles.topRow}>
          <strong>{title}</strong>
          <span style={styles.difficulty}>{difficultyLabel[difficulty]}</span>
        </div>
        <div style={styles.meta}>
          {distanceKm.toFixed(1)}km · {estimatedMinutes}분 · {areaName}
        </div>
        <div style={styles.tagRow}>
          {tags.slice(0, 3).map((tag) => (
            <span key={tag.id} style={styles.tag}>
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    width: "100%",
    border: "1px solid #d8dee4",
    borderRadius: 20,
    padding: 0,
    overflow: "hidden",
    backgroundColor: "#ffffff",
    textAlign: "left",
  },
  imagePlaceholder: {
    height: 120,
    background:
      "linear-gradient(135deg, rgba(46,125,50,0.22), rgba(30,136,229,0.22))",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: 16,
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: 8,
  },
  meta: {
    color: "#57606a",
    fontSize: 14,
  },
  difficulty: {
    color: "#1f6feb",
    fontSize: 13,
  },
  tagRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    borderRadius: 999,
    padding: "6px 10px",
    backgroundColor: "#eef2f6",
    fontSize: 12,
  },
};
