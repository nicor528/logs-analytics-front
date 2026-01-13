import { useLogs } from "../contexts/LogsContext";
import ErrorDetailPanel from "../components/ErrorDetailPanel";
import StackTraceBox from "../components/StackTraceBox";

export default function ErrorDetail() {
  const { selectedLog } = useLogs();

  if (!selectedLog) {
    return <p>Loading error...</p>;
  }

  return (
    <>
      <ErrorDetailPanel log={selectedLog} />
      <StackTraceBox stack={selectedLog.stack} />
    </>
  );
}
