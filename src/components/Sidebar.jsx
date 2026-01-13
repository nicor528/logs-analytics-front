import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      <nav>
        <NavItem to="/dashboard" label="Dashboard" />
        <NavItem to="/logs" label="Log Viewer" />
        <NavItem to="/analysis" label="Error Analysis" />
        <NavItem to="/settings" label="Settings" />
      </nav>
    </aside>
  );
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...styles.item,
        backgroundColor: isActive
          ? "rgba(255,255,255,0.1)"
          : "transparent",
      })}
    >
      {label}
    </NavLink>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    backgroundColor: "var(--dark-blue)",
    color: "var(--white)",
    paddingTop: "80px",
  },
  item: {
    display: "block",
    padding: "12px 20px",
    color: "var(--white)",
    textDecoration: "none",
    transition: "background-color 0.2s ease",
  },
};
