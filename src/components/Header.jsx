import { useAuth } from "../contexts/AuthContext";

export default function Header({ variant = "private" }) {
  const { logout } = useAuth();

  return (
    <header style={styles.header}>
      <div style={styles.logo}>LogMonitor</div>

      {variant === "private" && (
        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      )}
    </header>
  );
}

const styles = {
  header: {
    height: "60px",
    backgroundColor: "var(--primary-blue)",
    color: "var(--white)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  logo: {
    fontWeight: 600,
    fontSize: "18px",
  },
  logout: {
    background: "transparent",
    border: "1px solid var(--white)",
    color: "var(--white)",
    padding: "6px 12px",
    borderRadius: "4px",
  },
};
