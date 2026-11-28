import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    axios
      .get(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then((res) => {
        if (!ignore) setBook(res.data);
      })
      .catch((err) => {
        if (ignore) return;
        setError(
          err.response?.status === 404
            ? "This book doesn't exist or has been removed."
            : "We couldn't load this book. Try again in a moment."
        );
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/" className="text-emerald-800 hover:underline">
        Back to catalog
      </Link>

      {loading && <p className="mt-6 text-slate-600">Loading book...</p>}

      {error && (
        <p role="alert" className="mt-6 rounded-md border border-red-200 bg-red-50 p-4 text-red-800">
          {error}
        </p>
      )}

      {book && (
        <article className="mt-6">
          <h1 className="text-3xl font-bold text-slate-900">{book.title}</h1>
          <p className="mt-1 text-lg text-slate-600">by {book.author}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-slate-500">Genre</dt>
              <dd className="font-medium">{book.genre?.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">ISBN</dt>
              <dd className="font-medium">{book.isbn}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Availability</dt>
              <dd className="font-medium">
                {book.availableCopies} of {book.totalCopies} copies available
              </dd>
            </div>
          </dl>
        </article>
      )}
    </main>
  );
}