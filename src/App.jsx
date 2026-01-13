import "./App.css";
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import debounce from "lodash/debounce";

function App() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);

  // สร้าง debounced function สำหรับเรียก API
  const debouncedFetchBooks = useMemo(
    () => debounce(async (searchTerm) => {
      if (searchTerm.trim()) {
        const response = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(searchTerm)}`);
        setBooks(response.data.items || []);
      } else {
        setBooks([]);
      }
    }, 500),
    []
  );

  useEffect(() => {
    debouncedFetchBooks(search);
    
    // Cleanup function เพื่อยกเลิก debounce เมื่อ component unmount
    return () => {
      debouncedFetchBooks.cancel();
    };
  }, [search, debouncedFetchBooks]);

  return <div className="App">
    <h1>Find a Book</h1>
    <input 
      type="text" 
      value={search} 
      onChange={(e) => setSearch(e.target.value)} 
      placeholder="Search for books..."
    />
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          {book.volumeInfo.title}
        </li>
      ))}
    </ul>
  </div>;
}

export default App;
