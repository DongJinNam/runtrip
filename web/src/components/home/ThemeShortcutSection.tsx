import type { ThemeShortcutSectionProps } from "../../types/home";
import { ThemeChip } from "./ThemeChip";

export function ThemeShortcutSection({
  title,
  themes,
  onClickTheme,
}: ThemeShortcutSectionProps) {
  return (
    <section style={styles.root}>
      <h2 style={styles.title}>{title}</h2>
      <div style={styles.list}>
        {themes.map((theme) => (
          <ThemeChip key={theme.id} {...theme} onClick={onClickTheme} />
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: 18,
  },
  list: {
    display: "flex",
    gap: 10,
    overflowX: "auto",
    paddingBottom: 4,
  },
};
