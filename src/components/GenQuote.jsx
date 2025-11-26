import { useQuote } from "./../contexts/QuotesContext";
import Button from "./Button";
import GenPanel from "./GenPanel";
import ErrorMessage from "./ErrorMessage";
import styles from "../Styles/GenQuote.module.css";

function GenQuote() {
  const { getRandom, loading, addQuote } = useQuote();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Discover Wisdom</h2>
      <ErrorMessage />
      <GenPanel />
      <div className={styles.actions}>
        <Button disabled={loading} onClick={getRandom}>
          {loading ? "Loading..." : "Get Random"}
        </Button>
        <Button disabled={loading} onClick={addQuote}>
          Add Quote
        </Button>
      </div>
    </div>
  );
}

export default GenQuote;
