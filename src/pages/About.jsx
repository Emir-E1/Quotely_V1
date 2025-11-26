import NavBar from "../components/NavBar";
import styles from "../Styles/About.module.css";

function About() {
  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>About Quotely</h1>
          <p className={styles.subtitle}>
            A modern quote generator built with React
          </p>
        </div>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What is Quotely?</h2>
            <p className={styles.text}>
              Quotely is a beautiful, modern web application designed to inspire and motivate
              users through carefully curated quotes. Built with React and featuring an
              Apple-inspired iOS design, Quotely provides an elegant way to discover, save,
              and organize your favorite quotes.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Features</h2>
            <ul className={styles.featureList}>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>🎲</span>
                <div>
                  <strong>Random Quote Generation</strong>
                  <p>Discover inspiring quotes from a curated collection of 30+ quotes</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>💾</span>
                <div>
                  <strong>Save Your Favorites</strong>
                  <p>Build your personal library of saved quotes</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>🏷️</span>
                <div>
                  <strong>Category Organization</strong>
                  <p>Quotes organized by categories: motivation, wisdom, success, and life</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>📊</span>
                <div>
                  <strong>Statistics Dashboard</strong>
                  <p>Track your quote collection with detailed statistics</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>🎨</span>
                <div>
                  <strong>Beautiful Design</strong>
                  <p>Apple-inspired iOS design with smooth animations</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon}>📱</span>
                <div>
                  <strong>Fully Responsive</strong>
                  <p>Works seamlessly on desktop, tablet, and mobile devices</p>
                </div>
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Technology Stack</h2>
            <div className={styles.techGrid}>
              <div className={styles.techCard}>
                <strong>React 18.3.1</strong>
                <p>Modern UI library</p>
              </div>
              <div className={styles.techCard}>
                <strong>React Router</strong>
                <p>Client-side routing</p>
              </div>
              <div className={styles.techCard}>
                <strong>Context API</strong>
                <p>State management</p>
              </div>
              <div className={styles.techCard}>
                <strong>CSS Modules</strong>
                <p>Scoped styling</p>
              </div>
              <div className={styles.techCard}>
                <strong>Vite</strong>
                <p>Build tool</p>
              </div>
              <div className={styles.techCard}>
                <strong>JSON Server</strong>
                <p>Mock API</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Design Philosophy</h2>
            <p className={styles.text}>
              Quotely embraces the principles of Apple's design language: simplicity,
              elegance, and user-centricity. The app features a clean iOS-inspired green
              theme, smooth animations, and an intuitive interface that makes discovering
              and saving quotes a delightful experience.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default About;
