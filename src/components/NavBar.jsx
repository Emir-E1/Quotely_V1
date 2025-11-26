import { NavLink } from "react-router-dom";
import styles from "./../Styles/NavBar.module.css";

function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink
        to={"/"}
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        Home
      </NavLink>
      <NavLink
        to={"/about"}
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        About
      </NavLink>
      <NavLink
        to={"/app/quotes"}
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        My Quotes
      </NavLink>
      <NavLink
        to={"/stats"}
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        Stats
      </NavLink>
    </nav>
  );
}

export default NavBar;
