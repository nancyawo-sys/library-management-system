import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext.jsx";

export default function BookCard({ book }) {
  const { readingList, dispatch } = useReadingList();
  const inList = readingList.some((b) => b.id === book.id);

  const toggle = () => {
    if (inList) {
      dispatch({ type: "REMOVE_BOOK", payload: book.id });
    } else {
      dispatch({
        type: "ADD_BOOK",
        payload: { id: book.id, title: book.title, author: book.author, genre: book.genre },
      });
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 transition hover:border-emerald-700 hover:shadow-md">
      <Link
        to={`/books/${book.id}`}
        className="flex flex-1 flex-col focus:outline-none focus:ring-2 focus:ring-emerald-700"
      >
        <h2 className="text-lg font-semibold text-slate-900">{book.title}</h2>
        <p className="mt-1 text-slate-600">by {book.author}</p>
        {book.genre?.name && (
          <span className="mt-3 w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-sm text-emerald-800">
            {book.genre.name}
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={toggle}
        className={
          inList
            ? "mt-4 rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
            : "mt-4 rounded-md bg-emerald-700 px-3 py-2 text-sm text-white hover:bg-emerald-800"
        }
      >
        {inList ? "Remove from reading list" : "Add to reading list"}
      </button>
    </div>
  );
}