import { useState } from "react";
import { useLogs } from "../contexts/LogsContext";
import FilterBar from "../components/FilterBar";
import LogTable from "../components/LogTable";

export default function Logs() {
  const { logs } = useLogs();
  const [filter, setFilter] = useState("");

  if (!logs.length) {
    return <p>No logs available</p>;
  }

  return (
    <>
      <h1>Logs</h1>
      <FilterBar value={filter} onChange={setFilter} />
      <LogTable logs={logs} filter={filter} />
    </>
  );
}
