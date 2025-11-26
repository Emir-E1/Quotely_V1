import { useState, useMemo } from "react";
import { useQuote } from "../contexts/QuotesContext";
import styles from "../Styles/SavedQuotes.module.css";

function SavedQuotes() {
  const { savedQuotes } = useQuote();
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Get unique categories from saved quotes
  const savedCategories = useMemo(() => {
    return [...new Set(savedQuotes.map((q) => q.category))];
  }, [savedQuotes]);

  // Filter quotes by category
  const filteredQuotes = useMemo(() => {
    if (selectedCategory === "all") {
      return savedQuotes;
    }
    return savedQuotes.filter((quote) => quote.category === selectedCategory);
  }, [savedQuotes, selectedCategory]);

  if (savedQuotes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📚</span>
          <h2 className={styles.emptyTitle}>No Saved Quotes Yet</h2>
          <p className={styles.emptyText}>
            Start saving your favorite quotes to see them here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Saved Quotes</h1>
        <p className={styles.count}>
          {filteredQuotes.length} quote{filteredQuotes.length !== 1 ? 's' : ''} 
          {selectedCategory !== "all" && ` in ${selectedCategory}`}
        </p>
      </div>

      {savedCategories.length > 0 && (
        <div className={styles.filters}>
          <button
            className={`${styles.filterButton} ${selectedCategory === "all" ? styles.active : ""}`}
            onClick={() => setSelectedCategory("all")}
          >
            All
          </button>
          {savedCategories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${selectedCategory === category ? styles.active : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {filteredQuotes.length === 0 && savedQuotes.length > 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🔍</span>
          <h2 className={styles.emptyTitle}>No quotes in this category</h2>
          <p className={styles.emptyText}>
            Try selecting a different category
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredQuotes.map((quote) => (
            <div key={quote.id} className={styles.card}>
              <div className={styles.quoteContent}>
                <span className={styles.quoteIcon}>"</span>
                <p className={styles.quoteText}>{quote.text}</p>
                <span className={styles.quoteIconEnd}>"</span>
              </div>
              <span className={styles.category}>{quote.category}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedQuotes;

