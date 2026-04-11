import type { AICourseCtaSectionProps } from "../../types/home";

export function AICourseCtaSection({
  title,
  description,
  ctaLabel,
  emphasisText,
  onClickCta,
}: AICourseCtaSectionProps) {
  return (
    <section style={styles.root}>
      <h2 style={styles.title}>{title}</h2>
      <p style={styles.description}>{description}</p>
      {emphasisText ? <p style={styles.emphasis}>{emphasisText}</p> : null}
      <button type="button" style={styles.button} onClick={onClickCta}>
        {ctaLabel}
      </button>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 20,
    borderRadius: 24,
    backgroundColor: "#e7f1ea",
  },
  title: {
    margin: 0,
    fontSize: 18,
  },
  description: {
    margin: 0,
  },
  emphasis: {
    margin: 0,
    color: "#2f6f44",
    fontWeight: 600,
  },
  button: {
    border: "none",
    borderRadius: 16,
    padding: "14px 16px",
    backgroundColor: "#2f6f44",
    color: "#ffffff",
    fontWeight: 700,
  },
};
