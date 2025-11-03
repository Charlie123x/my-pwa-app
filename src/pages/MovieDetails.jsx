import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, Film, Users, Play, Star } from "lucide-react";
import MovieList from "../components/MovieList";

const API_KEY = "3ae4907c";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [related, setRelated] = useState([]);
  const [isFavorited, setIsFavorited] = useState(false);

  // New: Rating and Comments
  const [userRating, setUserRating] = useState(0);
  const [userComment, setUserComment] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);

  // Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );
      const data = await response.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  // Fetch related movies
  useEffect(() => {
    if (!movie || !movie.Genre) return;
    const fetchRelated = async () => {
      const firstGenre = movie.Genre.split(",")[0].trim();
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
          firstGenre
        )}`
      );
      const data = await response.json();
      if (data.Search) {
        const filtered = data.Search.filter((m) => m.imdbID !== id);
        setRelated(filtered);
      } else {
        setRelated([]);
      }
    };
    fetchRelated();
  }, [movie, id]);

  // Check if movie is in favorites
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorited(stored.some((m) => m.imdbID === id));
  }, [id]);

  // Load feedback for this movie
  useEffect(() => {
    const allFeedback = JSON.parse(localStorage.getItem("feedback")) || {};
    setFeedbackList(allFeedback[id] || []);
  }, [id]);

  // Toggle favorite
  const toggleFavorite = () => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = stored.find((m) => m.imdbID === movie.imdbID);

    if (exists) {
      const updated = stored.filter((m) => m.imdbID !== movie.imdbID);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setIsFavorited(false);
      alert("Removed from Favorites 💔");
    } else {
      stored.push(movie);
      localStorage.setItem("favorites", JSON.stringify(stored));
      setIsFavorited(true);
      alert("Added to Favorites ❤️");
    }
  };

  // Handle feedback submit
  const handleFeedbackSubmit = () => {
    if (userRating === 0) {
      alert("Please select a rating ⭐");
      return;
    }

    if (userComment.trim() === "") {
      alert("Please write a comment 💬");
      return;
    }

    const newFeedback = {
      rating: userRating,
      comment: userComment.trim(),
      date: new Date().toLocaleString(),
    };

    const allFeedback = JSON.parse(localStorage.getItem("feedback")) || {};
    const updatedFeedback = allFeedback[id]
      ? [...allFeedback[id], newFeedback]
      : [newFeedback];

    allFeedback[id] = updatedFeedback;
    localStorage.setItem("feedback", JSON.stringify(allFeedback));

    setFeedbackList(updatedFeedback);
    setUserRating(0);
    setUserComment("");

    alert("Thank you for your feedback! 🌟");
  };

  if (!movie) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <div className="inline-block px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full border-2 border-cyan-400 shadow-lg shadow-cyan-500/20 animate-pulse">
            <p className="text-cyan-400 font-medium">
              ✧ Loading movie details... ✧
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-cyan-500 opacity-10 text-9xl">✦</div>
        <div className="absolute top-40 right-20 text-cyan-400 opacity-10 text-7xl">♡</div>
        <div className="absolute bottom-32 left-1/4 text-cyan-500 opacity-10 text-6xl">✧</div>
      </div>

      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-6 py-3 cursor-pointer bg-gray-900 backdrop-blur-xl text-cyan-400 rounded-full hover:bg-gray-800 transition-all hover:scale-105 shadow-md shadow-cyan-500/20 border-2 border-gray-700 hover:border-cyan-400 flex items-center gap-2 font-medium"
        >
          <ArrowLeft size={18} />
          <span>Back to Movies</span>
        </button>

        {/* Movie Details Card */}
        <div className="relative">
          <div className="absolute -inset-4 bg-linear-to-r from-cyan-500 via-cyan-400 to-cyan-500 rounded-3xl blur-2xl opacity-20"></div>
          <div className="relative bg-gray-900/90 backdrop-blur-xl shadow-2xl shadow-cyan-500/20 rounded-3xl overflow-hidden border-2 border-gray-800">
            <div className="flex flex-col md:flex-row gap-8 p-8">
              {/* Poster */}
              <div className="md:w-1/3">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/400x600/06B6D4/000000?text=No+Poster"
                  }
                  alt={movie.Title}
                  className="w-full rounded-2xl shadow-xl border-4 border-gray-800"
                />
              </div>

              {/* Details */}
              <div className="flex-1 space-y-6">
                <h2 className="text-4xl font-bold bg-linear-to-r from-cyan-400 via-cyan-300 to-cyan-400 bg-clip-text text-transparent mb-3">
                  {movie.Title}
                </h2>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full border-2 border-cyan-400/50">
                  <Star className="text-yellow-400" size={16} fill="currentColor" />
                  <span className="text-cyan-400 font-semibold">
                    {movie.imdbRating || "N/A"} / 10
                  </span>
                </div>

                <div className="p-4 bg-linear-to-br from-gray-800 to-gray-900 rounded-2xl border border-cyan-400/30">
                  <p className="text-sm font-semibold text-cyan-400 mb-2">✧ Plot</p>
                  <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
                </div>

                {/* Watch Trailer */}
                <button
                  onClick={() =>
                    window.open(
                      `https://www.youtube.com/results?search_query=${encodeURIComponent(
                        movie.Title + " trailer"
                      )}`
                    )
                  }
                  className="w-full px-6 py-4 bg-linear-to-r from-cyan-500 to-cyan-400 text-black rounded-2xl font-bold shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3 transition-all"
                >
                  <Play size={20} fill="black" />
                  <span>Watch Trailer on YouTube</span>
                </button>

                {/* Favorites */}
                <button
                  onClick={toggleFavorite}
                  className={`w-full px-6 py-4 border-2 rounded-2xl font-semibold transition-all ${
                    isFavorited
                      ? "bg-cyan-500 text-black border-cyan-400 hover:bg-cyan-400"
                      : "bg-gray-900 text-cyan-400 border-cyan-400 hover:bg-gray-800"
                  }`}
                >
                  {isFavorited
                    ? "💔 Remove from Favorites"
                    : "❤️ Add to Favorites"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="mt-12 bg-gray-900/80 rounded-3xl border border-cyan-400/30 p-8">
          <h3 className="text-2xl font-bold text-cyan-400 mb-4">Rate & Comment</h3>

          {/* Rating Stars */}
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={28}
                onClick={() => setUserRating(star)}
                className={`cursor-pointer transition ${
                  star <= userRating ? "text-yellow-400" : "text-gray-500"
                }`}
                fill={star <= userRating ? "currentColor" : "none"}
              />
            ))}
          </div>

          {/* Comment Input */}
          <textarea
            value={userComment}
            onChange={(e) => setUserComment(e.target.value)}
            placeholder="Write your comment..."
            className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 mb-4"
            rows={4}
          />

          <button
            onClick={handleFeedbackSubmit}
            className="px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl hover:bg-cyan-400 transition"
          >
            Submit Feedback
          </button>

          {/* Display Feedback */}
          {feedbackList.length > 0 && (
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-cyan-300 mb-3">
                User Reviews ({feedbackList.length})
              </h4>
              <div className="space-y-4">
                {feedbackList.map((fb, i) => (
                  <div
                    key={i}
                    className="p-4 bg-gray-800 rounded-xl border border-gray-700"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(fb.rating)].map((_, j) => (
                        <Star
                          key={j}
                          size={16}
                          fill="currentColor"
                          className="text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-300">{fb.comment}</p>
                    <p className="text-sm text-gray-500 mt-1">{fb.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Movies */}
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-cyan-400">Related Movies</h3>
            <span className="text-cyan-400">✧</span>
          </div>
          {related.length > 0 ? (
            <MovieList movies={related} />
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No related movies found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
