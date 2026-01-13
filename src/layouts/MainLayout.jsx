import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <div style={styles.wrapper}>
      <Header variant="private" />
      <div style={styles.body}>
        <Sidebar />
        <main style={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    overflow: "hidden",
  },
  body: {
    display: "flex",
    height: "calc(100vh - 60px)",
  },
  content: {
    flex: 1,
    padding: "24px",
    overflowY: "auto",
    backgroundColor: "var(--light-gray)",
  },
};
