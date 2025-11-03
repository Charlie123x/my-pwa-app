import { Search, Sparkles } from 'lucide-react';

function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  return (
    <div className="flex justify-center my-8 px-4">
      <div className="relative w-full max-w-2xl">
        <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 via-cyan-400 to-cyan-500 rounded-full blur opacity-30"></div>
        <div className="relative flex items-center bg-gray-900/90 backdrop-blur-xl rounded-full border-2 border-gray-700 shadow-lg hover:border-cyan-400 transition-all">
          <div className="pl-6 text-cyan-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="✧ Search for movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onSearch()}
            className="flex-1 p-4 bg-transparent outline-none text-gray-100 placeholder-gray-500"
          />
          <button
            onClick={onSearch}
            className="m-1 px-6 py-3 bg-linear-to-r from-cyan-500 to-cyan-400 text-black rounded-full font-bold shadow-md shadow-cyan-500/50 hover:shadow-lg hover:shadow-cyan-400/60 transition-all hover:scale-105 flex items-center gap-2"
          >
            <span>Search</span>
            <Sparkles size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;