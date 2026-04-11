import type { HeaderProps } from "../../types/home";

export function AppHeader({
  brandName,
  currentLocationName,
  showLocationBadge,
  rightActionType = "notification",
  locationStatus = "idle",
  onClickLocation,
  onClickRightAction,
}: HeaderProps) {
  const locationLabel =
    locationStatus === "loading"
      ? "위치 확인 중"
      : currentLocationName ?? "위치 설정";

  return (
    <header style={styles.root}>
      <div style={styles.brand}>{brandName}</div>
      <button style={styles.locationButton} type="button" onClick={onClickLocation}>
        {showLocationBadge ? "📍 " : ""}
        {locationLabel}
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
    backgroundColor: "rgba(247, 247, 242, 0.9)",
    backdropFilter: "blur(14px)",
  },
  brand: {
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: "-0.03em",
  },
  locationButton: {
    border: "1px solid #d0d7de",
    borderRadius: 999,
    padding: "8px 12px",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  iconButton: {
    border: "none",
    borderRadius: 10,
    padding: "8px 10px",
    backgroundColor: "#ece7dc",
    cursor: "pointer",
  },
};
