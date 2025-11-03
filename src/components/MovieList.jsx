import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-block px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full border-2 border-cyan-400 shadow-lg shadow-cyan-500/20">
          <p className="text-cyan-400 font-medium">✧ No movies found. Try searching! ✧</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 max-w-7xl mx-auto">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;