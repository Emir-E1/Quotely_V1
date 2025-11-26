import { useQuote } from "../contexts/QuotesContext";
import styles from "../Styles/GenPanel.module.css";

function GenPanel() {
  const { genQuote } = useQuote();

  if (!genQuote) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <span className={styles.icon}>💭</span>
          <p className={styles.emptyText}>
            Click "Get Random" to discover an inspiring quote
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.quoteContent}>
        <span className={styles.quoteIcon}>"</span>
        <h2 className={styles.quoteText}>{genQuote.text}</h2>
        <span className={styles.quoteIconEnd}>"</span>
      </div>
      <span className={styles.category}>{genQuote.category}</span>
    </div>
  );
}

export default GenPanel;
