import type { AppTab, BottomNavigationProps } from "../../types/home";

const tabs: Array<{ id: AppTab; label: string }> = [
  { id: "home", label: "홈" },
  { id: "explore", label: "탐색" },
  { id: "run", label: "러닝" },
  { id: "history", label: "기록" },
  { id: "my", label: "마이" },
];

export function BottomNavigation({
  activeTab,
  onChangeTab,
}: BottomNavigationProps) {
  return (
    <nav style={styles.root}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChangeTab(tab.id)}
          style={{
            ...styles.tab,
            ...(tab.id === activeTab ? styles.activeTab : null),
          }}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    position: "fixed",
    bottom: 0,
    width: "100%",
    maxWidth: 480,
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 8,
    padding: 12,
    backgroundColor: "#ffffff",
    borderTop: "1px solid #d0d7de",
  },
  tab: {
    border: "none",
    borderRadius: 12,
    padding: "10px 8px",
    backgroundColor: "transparent",
    color: "#57606a",
  },
  activeTab: {
    backgroundColor: "#1f6feb",
    color: "#ffffff",
    fontWeight: 700,
  },
};
