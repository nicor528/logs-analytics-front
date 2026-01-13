export default function MetricCard({ title, value }) {
  return (
    <div style={styles.card}>
      <span style={styles.title}>{title}</span>
      <span style={styles.value}>{value}</span>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "var(--white)",
    padding: "20px",
    borderRadius: "8px",
  },
  title: {
    color: "var(--text-secondary)",
    fontSize: "14px",
  },
  value: {
    fontSize: "28px",
    fontWeight: 600,
  },
};
