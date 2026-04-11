import type { HeroSearchSectionProps } from "../../types/home";
import { SearchBar } from "./SearchBar";

export function HeroSearchSection({
  title,
  description,
  placeholder,
  helperText,
  onClickSearch,
}: HeroSearchSectionProps) {
  return (
    <section style={styles.root}>
      <div style={styles.kicker}>러닝 여행 코스 추천</div>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.description}>{description}</p>
      <SearchBar placeholder={placeholder} readOnly onClick={onClickSearch} />
      {helperText ? <p style={styles.helper}>{helperText}</p> : null}
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 20,
    background:
      "linear-gradient(135deg, rgba(30,136,229,0.12), rgba(46,125,50,0.12))",
    borderRadius: 24,
  },
  kicker: {
    fontSize: 12,
    fontWeight: 700,
    color: "#1f6feb",
    textTransform: "uppercase",
  },
  title: {
    margin: 0,
    fontSize: 28,
    lineHeight: 1.15,
  },
  description: {
    margin: 0,
    color: "#57606a",
  },
  helper: {
    margin: 0,
    fontSize: 13,
    color: "#57606a",
  },
};
