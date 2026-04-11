import type { AppShellProps } from "../../types/home";
import { AppBottomNavigation } from "./AppBottomNavigation";

export function AppShell({
  activeTab,
  onChangeTab,
  children,
}: AppShellProps) {
  return (
    <div style={styles.page}>
      <div style={styles.content}>{children}</div>
      <AppBottomNavigation activeTab={activeTab} onChangeTab={onChangeTab} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: "0 auto",
    maxWidth: 480,
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    color: "#1f2328",
  },
  content: {
    flex: 1,
    paddingBottom: 96,
  },
};
