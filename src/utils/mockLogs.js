export const mockLogs = [
  {
    id: "1",
    level: "Error",
    message: "Unhandled promise rejection",
    timestamp: "2026-01-10T14:22:31Z",
    stack: `TypeError: Cannot read property 'map' of undefined
    at Logs.jsx:42
    at renderWithHooks (react-dom.development.js:16305)`,
  },
  {
    id: "2",
    level: "Warning",
    message: "Deprecated API usage detected",
    timestamp: "2026-01-10T13:55:02Z",
  },
  {
    id: "3",
    level: "Info",
    message: "User successfully authenticated",
    timestamp: "2026-01-10T13:40:11Z",
  },
  {
    id: "4",
    level: "Error",
    message: "Database connection timeout",
    timestamp: "2026-01-10T12:10:47Z",
    stack: `Error: timeout exceeded
    at connect (db.js:88)
    at async initApp (server.js:21)`,
  },
];
