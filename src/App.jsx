import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);

  async function fetchBooks() {
    const response = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${search}`
    );
    console.log(response);
    setBooks(response.data.items);
  }

  useEffect(() => {
    if (search) {
      fetchBooks();
    } else {
      setBooks([]);
    }
  }, [search]);

  return (
    <div className="App">
      {/* start coding here */}
      <h1>Find a Book</h1>
      <input
        type="text"
        placeholder="Search for a book"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
