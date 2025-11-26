import GenQuote from "../components/GenQuote";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import styles from "../Styles/AppLayout.module.css";

function AppLayout() {
  return (
    <div className={styles.container}>
      <NavBar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Quotely</h1>
          <p className={styles.subtitle}>Discover wisdom, one quote at a time</p>
        </div>
        <div className={styles.content}>
          <GenQuote />
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
