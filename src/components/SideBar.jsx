import styles from "../Styles/SideBar.module.css";

function SideBar() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Side Bar for Quotes</h2>
      <div className={styles.content}>
        {/* Contenu de la sidebar */}
      </div>
    </div>
  );
}

export default SideBar;
