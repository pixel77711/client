
import { useState } from "react";
import BookGrid from "../components/BookGrid";
import SearchBar from "../components/SearchBar";

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");

  return (
    <div>
      <h1>Library Management System</h1>

      <SearchBar onSearch={setSearch} />

      <select
        value={genreId}
        onChange={(e) => setGenreId(e.target.value)}
      >
        <option value="">All Genres</option>
        <option value="1">Fiction</option>
        <option value="2">Science</option>
        <option value="3">History</option>
        <option value="4">Technology</option>
      </select>

      <BookGrid search={search} genreId={genreId} />
    </div>
  );
}

export default HomePage;
