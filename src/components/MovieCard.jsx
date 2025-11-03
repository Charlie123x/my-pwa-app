import { useNavigate } from "react-router-dom";
import { Play, Star, Calendar } from "lucide-react";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      className="group relative cursor-pointer"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
    >
      {/* Main card */}
      <div className="relative bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-cyan-text-cyan-400/20">
        
        {/* Animated linear border effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-r from-cyan-text-cyan-400 via-cyan-400 to-cyan-text-cyan-400 blur-xl -z-10"></div>

        {/* Poster with overlay */}
        <div className="relative h-96 overflow-hidden">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450/7C3AED/FFFFFF?text=No+Poster"
            }
            alt={movie.Title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:blur-sm"
          />
          
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          
          {/* Play button overlay - appears on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-cyan-text-cyan-400 rounded-full p-6 transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
              <Play className="w-8 h-8 text-white fill-white" />
            </div>
          </div>

          {/* Year badge */}
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-cyan-text-cyan-400/30">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-semibold text-white">{movie.Year}</span>
            </div>
          </div>

          {/* Rating badge (placeholder) */}
          <div className="absolute top-4 left-4 bg-linear-to-br from-yellow-500 to-orange-500 px-3 py-1.5 rounded-full shadow-lg">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-white fill-white" />
              <span className="text-xs font-bold text-white">8.5</span>
            </div>
          </div>
        </div>

        {/* Content section */}
        <div className="p-5 relative">
          {/* Title */}
          <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-cyan-text-cyan-400 group-hover:to-white transition-all duration-300">
            {movie.Title}
          </h2>

          {/* Bottom section */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
              Click to explore
            </span>
            
            {/* Arrow indicator */}
            <div className="flex items-center gap-1 text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
              <span className="text-sm font-semibold">View</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Shine effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;