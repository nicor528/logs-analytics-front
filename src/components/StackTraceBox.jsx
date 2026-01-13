export default function StackTraceBox({ stack }) {
  return (
    <pre style={styles.box}>
      {stack || "No stack trace available"}
    </pre>
  );
}

const styles = {
  box: {
    backgroundColor: "var(--dark-blue)",
    color: "var(--white)",
    padding: "16px",
    borderRadius: "8px",
    overflowX: "auto",
  },
};
