import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar.jsx";
import BookGrid from "../components/BookGrid.jsx";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    let ignore = false;
    axios
      .get(`${import.meta.env.VITE_API_URL}/genres`)
      .then((res) => {
        if (!ignore) setGenres(res.data);
      })
      .catch((err) => console.error("Could not load genres", err));
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Library catalog</h1>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <SearchBar onSearch={setSearch} />

        <select
          aria-label="Filter by genre"
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 sm:w-56"
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}