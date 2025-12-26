import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Notes from "./pages/Notes";
import Navbar from "./pages/Navbar";

export default function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "notes" : "login"
  );

  const [dark, setDark] = useState(
    localStorage.getItem("dark") === "true"
  );

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dark", dark);
  }, [dark]);

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 transition">
      
      {/* Navbar */}
    <Navbar
  page={page}
  setPage={setPage}
  logout={logout}
  dark={dark}
  setDark={setDark}
/>


      {/* Pages */}
      {!localStorage.getItem("token") && (
        <div className="flex items-center justify-center pt-20">
          {page === "login" && <Login switchPage={setPage} />}
          {page === "register" && <Register switchPage={setPage} />}
        </div>
      )}

      {localStorage.getItem("token") && (
        <Notes logout={logout} dark={dark} setDark={setDark} />
      )}

    </div>
  );
}
