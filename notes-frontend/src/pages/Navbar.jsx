export default function Navbar({ page, setPage, logout, dark, setDark }) {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50
      bg-indigo-600 shadow-md
      px-6 py-4 flex justify-between items-center"
    >
      {/* Logo */}
      <h1
        className="text-xl font-bold text-white cursor-pointer"
        onClick={() => isLoggedIn && setPage("notes")}
      >
        📝 NotesApp
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-2 rounded-lg
            bg-indigo-500 text-white
            hover:bg-indigo-700 transition"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {!isLoggedIn ? (
          <>
            <button
              onClick={() => setPage("login")}
              className="text-white hover:underline"
            >
              Login
            </button>

            <button
              onClick={() => setPage("register")}
              className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Register
            </button>
          </>
        ) : (
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
