import type { QuickActionButtonRowProps } from "../../types/home";

export function QuickActionButtonRow({
  primaryActionLabel,
  secondaryActionLabel,
  onClickPrimaryAction,
  onClickSecondaryAction,
}: QuickActionButtonRowProps) {
  return (
    <section style={styles.root}>
      <button type="button" style={styles.primaryButton} onClick={onClickPrimaryAction}>
        {primaryActionLabel}
      </button>
      <button
        type="button"
        style={styles.secondaryButton}
        onClick={onClickSecondaryAction}
      >
        {secondaryActionLabel}
      </button>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  primaryButton: {
    border: "none",
    borderRadius: 18,
    padding: "16px 14px",
    backgroundColor: "#111827",
    color: "#ffffff",
    fontWeight: 700,
  },
  secondaryButton: {
    border: "1px solid #d0d7de",
    borderRadius: 18,
    padding: "16px 14px",
    backgroundColor: "#ffffff",
    fontWeight: 700,
  },
};
