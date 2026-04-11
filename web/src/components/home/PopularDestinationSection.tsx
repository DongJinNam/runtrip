import type { PopularDestinationSectionProps } from "../../types/home";
import { LocationCard } from "./LocationCard";

export function PopularDestinationSection({
  title,
  destinations,
  isLoading,
  onClickDestination,
}: PopularDestinationSectionProps) {
  return (
    <section style={styles.root}>
      <h2 style={styles.title}>{title}</h2>
      <div style={styles.row}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div key={index} style={styles.skeleton} />
            ))
          : destinations.map((destination) => (
              <LocationCard
                key={destination.id}
                {...destination}
                onClick={onClickDestination}
              />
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
  row: {
    display: "flex",
    gap: 12,
    overflowX: "auto",
    paddingBottom: 4,
  },
  skeleton: {
    minWidth: 144,
    height: 158,
    borderRadius: 20,
    backgroundColor: "#eaeef2",
  },
};
