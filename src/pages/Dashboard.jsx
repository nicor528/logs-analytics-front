import { useLogs } from "../contexts/LogsContext";
import MetricCard from "../components/MetricCard";

export default function Dashboard() {
  const { logs, errorLogs } = useLogs();

  if (!logs.length) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div style={{"margin-top": "10px"}}>
      <h1>Dashboard</h1>

      <div style={styles.grid}>
        <MetricCard title="Total Logs" value={logs.length} />
        <MetricCard title="Errors" value={errorLogs.length} />
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "16px",
  },
};
