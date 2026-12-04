
import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <div className="book-card">
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>
    </div>
  )
}

export default BookCard
