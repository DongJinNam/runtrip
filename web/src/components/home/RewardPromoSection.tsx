import type { RewardPromoSectionProps } from "../../types/home";
import { RewardStatusCard } from "./RewardStatusCard";

export function RewardPromoSection({
  title,
  summary,
  ctaLabel,
  onClickCta,
}: RewardPromoSectionProps) {
  return (
    <section style={styles.root}>
      <h2 style={styles.title}>{title}</h2>
      <RewardStatusCard
        title="토스 / 캐시워크 연동"
        description={summary.description}
        isConnected={summary.isConnected}
        connectedServices={summary.connectedServices}
        pendingPointText={summary.pendingPointText}
        ctaLabel={ctaLabel}
        onClick={onClickCta}
      />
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
};
