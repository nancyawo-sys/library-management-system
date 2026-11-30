import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "readingList";

export const ReadingListContext = createContext({ readingList: [], dispatch: () => {} });

export function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      if (state.some((b) => b.id === action.payload.id)) return state;
      return [...state, action.payload];
    case "REMOVE_BOOK":
      return state.filter((b) => b.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    default:
      return state;
  }
}

function init(initial) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : initial;
  } catch {
    return initial;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, [], init);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export const useReadingList = () => useContext(ReadingListContext);