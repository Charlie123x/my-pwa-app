import { useState } from "react";
import { Menu, X, Film } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-black/95 backdrop-blur-lg shadow-lg shadow-cyan-500/20 border-b-2 border-cyan-400 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        {/* Logo + Title */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2 group">
            <Film className="text-cyan-400 w-7 h-7 group-hover:animate-pulse" />
            <h1 className="text-xl md:text-2xl font-bold text-white">
              JB<span className="text-cyan-400">Movies</span>
            </h1>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-gray-300 font-medium">
          <a
            href="/"
            className="hover:text-cyan-400 transition-colors duration-200 relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="/favorites"
            className="hover:text-cyan-400 transition-colors duration-200 relative group"
          >
            Favorites
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-cyan-400 hover:text-cyan-300 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-cyan-400/50 shadow-lg shadow-cyan-500/10">
          <nav className="flex flex-col items-center py-3 space-y-3 text-gray-300 font-medium">
            <a
              href="/"
              onClick={() => setIsOpen(false)}
              className="hover:text-cyan-400 transition-colors w-full text-center py-2"
            >
              Home
            </a>
            <a
              href="/favorites"
              onClick={() => setIsOpen(false)}
              className="hover:text-cyan-400 transition-colors w-full text-center py-2"
            >
              Favorites
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;