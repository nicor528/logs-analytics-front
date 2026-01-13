import { useNavigate } from "react-router-dom";
import { useLogs } from "../contexts/LogsContext";

export default function LogTable({ logs, filter }) {
  const navigate = useNavigate();
  const { setSelectedLog } = useLogs();

  const filtered = logs.filter((log) =>
    log.message?.toLowerCase().includes(filter.toLowerCase())
  );

  if (!filtered.length) {
    return <p>No logs available</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th>Level</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((log, idx) => (
          <tr
            key={idx}
            style={styles.row}
            onClick={() => {
              setSelectedLog(log);
              navigate(`/logs/errors/${idx}`);
            }}
          >
            <td>{log.level}</td>
            <td>{log.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    backgroundColor: "var(--white)",
    borderCollapse: "collapse",
  },
  row: {
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
};
