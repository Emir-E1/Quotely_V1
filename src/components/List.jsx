import { useQuote } from "../contexts/QuotesContext";

function List() {
  const { savedQuotes } = useQuote();
  if (!savedQuotes) {
    return <h1>No saved Quotes for now</h1>;
  }
  return (
    <ul>
      {savedQuotes.map((el) => (
        <li key={el.id}>
          <strong>{el.text}</strong>
          <p>{el.category}</p>
        </li>
      ))}
    </ul>
  );
}

export default List;
