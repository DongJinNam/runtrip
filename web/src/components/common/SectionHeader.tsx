type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onClickAction?: () => void;
};

export function SectionHeader({
  title,
  actionLabel,
  onClickAction,
}: SectionHeaderProps) {
  return (
    <div style={styles.root}>
      <h2 style={styles.title}>{title}</h2>
      {actionLabel && onClickAction ? (
        <button type="button" style={styles.action} onClick={onClickAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 800,
  },
  action: {
    border: "none",
    background: "transparent",
    color: "#0b57d0",
    fontWeight: 700,
    cursor: "pointer",
  },
};
