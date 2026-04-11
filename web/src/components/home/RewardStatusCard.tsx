import type { RewardStatusCardProps } from "../../types/home";

export function RewardStatusCard({
  isConnected,
  connectedServices,
  title,
  description,
  pendingPointText,
  ctaLabel,
  onClick,
}: RewardStatusCardProps) {
  return (
    <div style={styles.root}>
      <div style={styles.topRow}>
        <strong>{title ?? "리워드 상태"}</strong>
        <span style={styles.badge}>{isConnected ? "연동됨" : "미연동"}</span>
      </div>
      <p style={styles.description}>{description}</p>
      <div style={styles.serviceRow}>
        {connectedServices.length > 0 ? (
          connectedServices.map((service) => (
            <span key={service} style={styles.serviceChip}>
              {service}
            </span>
          ))
        ) : (
          <span style={styles.serviceChip}>연결된 서비스 없음</span>
        )}
      </div>
      {pendingPointText ? <p style={styles.pending}>{pendingPointText}</p> : null}
      {ctaLabel && onClick ? (
        <button type="button" style={styles.button} onClick={onClick}>
          {ctaLabel}
        </button>
      ) : null}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    borderRadius: 20,
    padding: 18,
    backgroundColor: "#ffffff",
    border: "1px solid #d8dee4",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    borderRadius: 999,
    padding: "5px 10px",
    backgroundColor: "#eef2f6",
    fontSize: 12,
  },
  description: {
    margin: 0,
    color: "#57606a",
  },
  serviceRow: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  serviceChip: {
    borderRadius: 999,
    padding: "6px 10px",
    backgroundColor: "#f3f4f6",
    fontSize: 12,
  },
  pending: {
    margin: 0,
    color: "#2f6f44",
    fontWeight: 600,
  },
  button: {
    alignSelf: "flex-start",
    border: "none",
    borderRadius: 12,
    padding: "10px 14px",
    backgroundColor: "#111827",
    color: "#ffffff",
    fontWeight: 700,
  },
};
