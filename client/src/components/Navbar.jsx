import { Sun, Moon, Trophy } from "lucide-react";

function Navbar({ theme, setTheme }) {
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <nav className="flex items-center justify-between bg-primary text-white rounded-full px-5 sm:px-8 h-16 sm:h-[76px] shadow-lg">

      <a href="/dashboard" className="text-2xl font-black tracking-tighter">
        DISCIPLINE<span className="text-accent">.</span>
      </a>

      <div className="flex items-center gap-3 sm:gap-7">

        <a
          href="#leaderboard"
          className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-accent transition"
        >
          <Trophy size={18} />
          Leaderboard
        </a>

        <button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full border border-white/20 bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={19} />
          ) : (
            <Sun size={19} />
          )}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;