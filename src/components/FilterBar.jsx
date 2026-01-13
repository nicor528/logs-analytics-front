export default function FilterBar({ value, onChange }) {
  return (
    <input
      style={styles.input}
      placeholder="Filter logs..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "16px",
  },
};