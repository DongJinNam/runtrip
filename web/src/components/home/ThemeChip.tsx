import type { ThemeChipProps } from "../../types/home";

export function ThemeChip({
  id,
  label,
  icon,
  selected,
  onClick,
}: ThemeChipProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(id)}
      style={{
        ...styles.root,
        ...(selected ? styles.selected : null),
      }}
    >
      {icon ? <span>{icon}</span> : null}
      <span>{label}</span>
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    border: "1px solid #d0d7de",
    borderRadius: 999,
    padding: "10px 14px",
    backgroundColor: "#ffffff",
    whiteSpace: "nowrap",
  },
  selected: {
    borderColor: "#1f6feb",
    backgroundColor: "#dbeafe",
  },
};
