import { useEffect, useRef, useState } from "react";

const API_KEY = "3ae4907c";

function Banner() {
  const sliderRef = useRef(null);
  const [movieImages, setMovieImages] = useState([]);

  useEffect(() => {
    const popularTitles = [
      "Toy Story",
      "Finding Nemo",
      "The Lion King",
      "Frozen",
      "Moana",
      "Coco",
      "Inside Out",
      "Up",
      "WALL-E",
      "Ratatouille",
      "Shrek",
      "Kung Fu Panda",
      "How to Train Your Dragon",
      "The Incredibles",
      "Zootopia",
      "Big Hero 6",
      "Tangled",
      "Brave",
      "Monsters Inc",
    ];

    const fetchPosters = async () => {
      const posters = [];
      for (const title of popularTitles) {
        try {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(title)}`
          );
          const data = await res.json();
          if (data.Poster && data.Poster !== "N/A") {
            posters.push(data.Poster);
          }
        } catch (err) {
          console.error("Error fetching:", title, err);
        }
      }

      // Duplicate posters for seamless infinite scroll
      const doubled = [...posters, ...posters];
      setMovieImages(doubled);
    };

    fetchPosters();
  }, []);

  useEffect(() => {
    if (!sliderRef.current || movieImages.length === 0) return;

    const slider = sliderRef.current;
    let scrollPos = 0;
    const speed = 0.5;
    let animationFrame;

    const scroll = () => {
      scrollPos += speed;
      if (scrollPos >= slider.scrollWidth / 2) scrollPos = 0;
      slider.scrollLeft = scrollPos;
      animationFrame = requestAnimationFrame(scroll);
    };

    const start = setTimeout(() => {
      animationFrame = requestAnimationFrame(scroll);
    }, 800);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(start);
    };
  }, [movieImages]);

  if (movieImages.length === 0) {
    return (
      <div className="w-full h-72 flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-cyan-400 font-medium tracking-wide">Loading popular movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden bg-black py-8">
      {/* Cyan accent bars */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-cyan-400 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-cyan-400 to-transparent"></div>
      
      <div
        ref={sliderRef}
        className="flex overflow-x-scroll whitespace-nowrap scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movieImages.map((img, index) => (
          <div
            key={index}
            className="inline-block w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] shrink-0 px-3"
          >
            <div className="relative group rounded-lg overflow-hidden shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/40 transition-all duration-300">
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 z-10"></div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400 rounded-lg transition-all duration-300 z-20"></div>
              <img
                src={img}
                alt={`Movie ${index}`}
                className="w-full h-56 sm:h-64 md:h-72 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Fade edges with black linear */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-black via-black to-transparent pointer-events-none z-30"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-black via-black to-transparent pointer-events-none z-30"></div>
    </div>
  );
}

export default Banner;