import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 transition hover:border-emerald-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-700"
    >
      <h2 className="text-lg font-semibold text-slate-900">{book.title}</h2>
      <p className="mt-1 text-slate-600">by {book.author}</p>
      {book.genre?.name && (
        <span className="mt-3 w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-sm text-emerald-800">
          {book.genre.name}
        </span>
      )}
    </Link>
  );
}