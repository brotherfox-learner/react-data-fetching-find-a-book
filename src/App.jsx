import "./App.css";
import { useState, useCallback } from "react";
import axios from "axios";

const debounce = (func) => {
  let timer;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, 500);
  };
};

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks] = useState([]);

  const fetchBooks = async (query) => {
    if (!query) return;
    try {
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      setBooks(response.data.items || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const debouncedFetch = useCallback(debounce((q) => fetchBooks(q)), []);

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
    debouncedFetch(e.target.value);
  };

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={searchQuery}
        onChange={handleChange}
      />
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <div>{book.volumeInfo.title}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;