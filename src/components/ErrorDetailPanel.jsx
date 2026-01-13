export default function ErrorDetailPanel({ log }) {
  return (
    <div style={styles.panel}>
      <h2>Error Detail</h2>
      <p><strong>Level:</strong> {log.level}</p>
      <p><strong>Message:</strong> {log.message}</p>
    </div>
  );
}

const styles = {
  panel: {
    backgroundColor: "var(--white)",
    padding: "20px",
    marginBottom: "16px",
    borderRadius: "8px",
  },
};
