import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function AuthLayout() {
  return (
    <div style={styles.wrapper}>
      <Header variant="public" />
      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "var(--light-gray)",
  },
  content: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "80px",
  },
};
