import type { LocationCardProps } from "../../types/home";

export function LocationCard({
  id,
  name,
  subtitle,
  tags,
  onClick,
}: LocationCardProps) {
  return (
    <button type="button" style={styles.card} onClick={() => onClick(id)}>
      <div style={styles.imagePlaceholder} />
      <strong>{name}</strong>
      {subtitle ? <span style={styles.subtitle}>{subtitle}</span> : null}
      {tags?.length ? (
        <div style={styles.tags}>
          {tags.slice(0, 2).map((tag) => (
            <span key={tag} style={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    minWidth: 144,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    border: "1px solid #d8dee4",
    borderRadius: 20,
    padding: 12,
    backgroundColor: "#ffffff",
    textAlign: "left",
  },
  imagePlaceholder: {
    height: 84,
    borderRadius: 14,
    background:
      "linear-gradient(135deg, rgba(240,173,78,0.25), rgba(30,136,229,0.2))",
  },
  subtitle: {
    color: "#57606a",
    fontSize: 13,
  },
  tags: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },
  tag: {
    borderRadius: 999,
    padding: "4px 8px",
    fontSize: 11,
    backgroundColor: "#f3f4f6",
  },
};
