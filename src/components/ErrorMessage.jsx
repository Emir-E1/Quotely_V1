import { useQuote } from "../contexts/QuotesContext";
import styles from "../Styles/ErrorMessage.module.css";

function ErrorMessage() {
  const { error } = useQuote();

  if (!error) return null;

  return (
    <div className={styles.container} role="alert">
      <span className={styles.icon}>⚠️</span>
      <p className={styles.message}>{error}</p>
    </div>
  );
}

export default ErrorMessage;

