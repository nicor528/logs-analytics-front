export default function AssistanceCard() {
  return (
    <div style={styles.card}>
      <h3>AI Assistance</h3>
      <p>Suggestions will be generated here.</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "var(--info-blue)",
    color: "var(--white)",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "16px",
  },
};
