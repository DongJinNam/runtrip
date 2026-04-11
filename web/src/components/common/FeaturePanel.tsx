type FeaturePanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
  onClickAction?: () => void;
};

export function FeaturePanel({
  eyebrow,
  title,
  description,
  actionLabel,
  onClickAction,
}: FeaturePanelProps) {
  return (
    <section style={styles.root}>
      <span style={styles.eyebrow}>{eyebrow}</span>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.description}>{description}</p>
      {actionLabel && onClickAction ? (
        <button type="button" style={styles.button} onClick={onClickAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 24,
    margin: "16px",
    borderRadius: 24,
    background: "linear-gradient(135deg, #f4efe4 0%, #e4eef8 100%)",
    boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.08em",
    color: "#0f6cbd",
    textTransform: "uppercase",
  },
  title: {
    margin: 0,
    fontSize: 28,
    lineHeight: 1.1,
  },
  description: {
    margin: 0,
    color: "#475467",
  },
  button: {
    alignSelf: "flex-start",
    border: "none",
    borderRadius: 999,
    padding: "12px 16px",
    backgroundColor: "#111827",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
};
