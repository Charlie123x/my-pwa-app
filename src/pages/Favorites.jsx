import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="p-6 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-cyan-300 mb-2">
            Your Favorites
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-0.5 w-16 bg-linear-to-r from-transparent to-cyan-400"></div>
            <span className="text-cyan-400 text-xl">❤️</span>
            <div className="h-0.5 w-16 bg-linear-to-l from-transparent to-cyan-400"></div>
          </div>
        </div>
        <MovieList movies={favorites} />
      </div>
    </div>
  );
}

export default Favorites;