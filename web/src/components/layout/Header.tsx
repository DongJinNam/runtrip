import type { HeaderProps } from "../../types/home";

export function Header({
  brandName,
  currentLocationName,
  showLocationBadge,
  rightActionType = "notification",
  onClickLocation,
  onClickRightAction,
}: HeaderProps) {
  return (
    <header style={styles.root}>
      <div style={styles.brand}>{brandName}</div>
      <button style={styles.locationButton} type="button" onClick={onClickLocation}>
        {showLocationBadge ? "📍 " : ""}
        {currentLocationName ?? "위치 설정"}
      </button>
      <button style={styles.iconButton} type="button" onClick={onClickRightAction}>
        {rightActionType === "profile" ? "내 정보" : "알림"}
      </button>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "grid",
    gridTemplateColumns: "1fr auto auto",
    alignItems: "center",
    gap: 12,
    padding: "16px",
    backgroundColor: "#f7f7f2",
  },
  brand: {
    fontSize: 20,
    fontWeight: 800,
  },
  locationButton: {
    border: "1px solid #d0d7de",
    borderRadius: 999,
    padding: "8px 12px",
    backgroundColor: "#ffffff",
  },
  iconButton: {
    border: "none",
    borderRadius: 10,
    padding: "8px 10px",
    backgroundColor: "#ece7dc",
  },
};
