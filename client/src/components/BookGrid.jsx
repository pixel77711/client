import BookCard from './BookCard'
import { useState, useEffect } from "react";
import axios from "axios";

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/books`,
          {
            params: {
              search: search,
              genreId: genreId,
            },
          }
        );

        setBooks(response.data);
      } catch (err) {
        setError("Failed to load books.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, genreId]);

  if (loading) return <p>Loading books...</p>;

  if (error) return <p>{error}</p>;

  if (books.length === 0) {
    return <p>No books found.</p>;
  }


  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
  
