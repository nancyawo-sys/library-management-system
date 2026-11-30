import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard.jsx";

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-slate-200 bg-white p-4">
      <div className="h-5 w-3/4 rounded bg-slate-200" />
      <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
      <div className="mt-4 h-5 w-20 rounded-full bg-slate-200" />
    </div>
  );
}

export default function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    const params = {};
    if (genreId) params.genreId = genreId;
    if (search) params.search = search;

    axios
      .get(`${import.meta.env.VITE_API_URL}/books`, { params })
      .then((res) => {
        if (!ignore) setBooks(Array.isArray(res.data) ? res.data : res.data.data ?? []);
      })
      .catch((err) => {
        if (!ignore) {
          console.error(err);
          setError("We couldn't load the books. Check that the API is running and try again.");
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [search, genreId]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-red-800">
        {error}
      </p>
    );
  }

  if (books.length === 0) {
    return (
      <p className="rounded-md border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
        No books match your search. Try a different title, author, or genre.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}