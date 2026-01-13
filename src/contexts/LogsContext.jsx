import { createContext, useContext, useEffect, useState } from "react";
import { mockLogs } from "../utils/mockLogs";

const LogsContext = createContext(null);

export function LogsProvider({ children }) {
  const [logs, setLogs] = useState([]);
  const [errorLogs, setErrorLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula fetch a backend
    setTimeout(() => {
      setLogs(mockLogs);
      setErrorLogs(mockLogs.filter(log => log.level === "Error"));
      setLoading(false);
    }, 800);
  }, []);

  return (
    <LogsContext.Provider
      value={{
        logs,
        errorLogs,
        selectedLog,
        setSelectedLog,
        loading,
      }}
    >
      {children}
    </LogsContext.Provider>
  );
}

export function useLogs() {
  return useContext(LogsContext);
}
