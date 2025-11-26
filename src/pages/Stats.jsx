import { useMemo } from "react";
import { useQuote } from "../contexts/QuotesContext";
import NavBar from "../components/NavBar";
import styles from "../Styles/Stats.module.css";

function Stats() {
  const { quotes, savedQuotes } = useQuote();

  // Calculate statistics
  const stats = useMemo(() => {
    const totalQuotes = quotes.length;
    const savedCount = savedQuotes.length;
    const categoriesCount = [...new Set(quotes.map((q) => q.category))].length;
    const savedCategoriesCount = [...new Set(savedQuotes.map((q) => q.category))].length;

    // Category distribution
    const categoryDistribution = quotes.reduce((acc, quote) => {
      acc[quote.category] = (acc[quote.category] || 0) + 1;
      return acc;
    }, {});

    // Saved quotes by category
    const savedByCategory = savedQuotes.reduce((acc, quote) => {
      acc[quote.category] = (acc[quote.category] || 0) + 1;
      return acc;
    }, {});

    return {
      totalQuotes,
      savedCount,
      categoriesCount,
      savedCategoriesCount,
      categoryDistribution,
      savedByCategory,
      savePercentage: totalQuotes > 0 ? ((savedCount / totalQuotes) * 100).toFixed(1) : 0,
    };
  }, [quotes, savedQuotes]);

  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Statistics</h1>
          <p className={styles.subtitle}>Your quote collection insights</p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>📚</div>
            <div className={styles.statValue}>{stats.totalQuotes}</div>
            <div className={styles.statLabel}>Total Quotes</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>💾</div>
            <div className={styles.statValue}>{stats.savedCount}</div>
            <div className={styles.statLabel}>Saved Quotes</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>📊</div>
            <div className={styles.statValue}>{stats.savePercentage}%</div>
            <div className={styles.statLabel}>Save Rate</div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>🏷️</div>
            <div className={styles.statValue}>{stats.categoriesCount}</div>
            <div className={styles.statLabel}>Categories</div>
          </div>
        </div>

        <div className={styles.sections}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>All Quotes by Category</h2>
            <div className={styles.categoryList}>
              {Object.entries(stats.categoryDistribution).map(([category, count]) => (
                <div key={category} className={styles.categoryItem}>
                  <span className={styles.categoryName}>{category}</span>
                  <div className={styles.categoryBar}>
                    <div
                      className={styles.categoryBarFill}
                      style={{ width: `${(count / stats.totalQuotes) * 100}%` }}
                    />
                  </div>
                  <span className={styles.categoryCount}>{count}</span>
                </div>
              ))}
            </div>
          </div>

          {stats.savedCount > 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Your Saved Quotes by Category</h2>
              <div className={styles.categoryList}>
                {Object.entries(stats.savedByCategory).map(([category, count]) => (
                  <div key={category} className={styles.categoryItem}>
                    <span className={styles.categoryName}>{category}</span>
                    <div className={styles.categoryBar}>
                      <div
                        className={styles.categoryBarFill}
                        style={{ width: `${(count / stats.savedCount) * 100}%` }}
                      />
                    </div>
                    <span className={styles.categoryCount}>{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Stats;
