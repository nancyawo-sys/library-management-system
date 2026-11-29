import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ReadingListContext } from "../context/ReadingListContext";

export default function Navbar() {
  const { readingList } = useContext(ReadingListContext);
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem" }}>
      <Link to="/">Home</Link>
      <Link to="/reading-list">Reading List ({readingList.length})</Link>
      <Link to="/book-space">Book a space</Link>
      {loggedIn ? (
        <button onClick={logout}>Log out</button>
      ) : (
        <>
          <Link to="/login">Log in</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}