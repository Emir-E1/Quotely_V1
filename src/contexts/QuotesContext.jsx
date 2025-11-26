import { createContext, useContext, useEffect, useState, useMemo } from "react";
const QuoteContext = createContext();

function QuoteProvider({ children }) {
  const [quotes, setQuotes] = useState([]);
  const [savedQuotes, setSavedQuotes] = useState([]);
  const [genQuote, setGenQuote] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Optimization: useMemo to avoid recalculating on every render
  const categories = useMemo(
    () => [...new Set(quotes.map((el) => el.category))],
    [quotes]
  );

  // FETCH ALL QUOTES -- GET
  useEffect(() => {
    async function fetchQuotes() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("http://localhost:5000/quotes");
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        setQuotes(data);
      } catch (err) {
        console.error("Error fetching quotes:", err);
        setError(err.message || "Failed to fetch quotes");
      } finally {
        setLoading(false);
      }
    }

    fetchQuotes();
  }, []);

  // GENERATE RANDOM QUOTE -- GET
  function getRandom() {
    try {
      if (quotes.length === 0) {
        setError("No quotes available. Please wait for quotes to load.");
        return;
      }
      const randomIndex = Math.floor(Math.random() * quotes.length);
      const data = quotes[randomIndex];
      setGenQuote(data);
      setError(null);
    } catch (err) {
      console.error("Error generating random quote:", err);
      setError(err.message || "Failed to generate random quote");
    }
  }

  // ADD QUOTE TO SAVED LIST
  function addQuote() {
    try {
      if (!genQuote) {
        setError("No quote selected. Please generate a quote first.");
        return;
      }
      
      setSavedQuotes((prev) => {
        // Prevent duplicates
        const isDuplicate = prev.some((quote) => quote.id === genQuote.id);
        if (isDuplicate) {
          setError("This quote is already saved!");
          return prev;
        }
        setError(null);
        return [...prev, genQuote];
      });
    } catch (err) {
      console.error("Error adding quote:", err);
      setError(err.message || "Failed to add quote");
    }
  }

  // RENDER CONTEXT PROVIDER
  return (
    <QuoteContext.Provider
      value={{
        quotes,
        getRandom,
        loading,
        genQuote,
        addQuote,
        savedQuotes,
        categories,
        error,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

function useQuote() {
  const context = useContext(QuoteContext);
  return context;
}

export { useQuote, QuoteProvider };
