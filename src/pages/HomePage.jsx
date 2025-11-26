import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import styles from "../Styles/HomePage.module.css";

function HomePage() {
  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.hero}>
        <h1 className={styles.title}>Quotely</h1>
        <p className={styles.subtitle}>
          Discover wisdom, inspiration, and motivation through carefully curated quotes
        </p>
        <Link to="/app" className={styles.ctaButton}>
          Get Started
        </Link>
      </div>
      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>🎲</span>
          <h3>Random Quotes</h3>
          <p>Discover inspiring quotes with a single click</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>💾</span>
          <h3>Save Favorites</h3>
          <p>Build your personal collection of wisdom</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon}>📚</span>
          <h3>30+ Quotes</h3>
          <p>Curated collection across multiple categories</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
