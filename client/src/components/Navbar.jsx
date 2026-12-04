
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function Navbar() {
  const { readingList } = useReadingList()

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        My Library
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <span>
          Reading List ({readingList.length})
        </span>

        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
