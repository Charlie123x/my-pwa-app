function Filters({ filters = {}, onFilterChange = () => {} }) {
  const handleChange = (e) => {
    onFilterChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 p-6 bg-black border-t-2 border-cyan-400">
      <select
        name="genre"
        value={filters.genre || ''}
        onChange={handleChange}
        className="px-6 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-cyan-400 font-medium focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 hover:border-cyan-400 transition-all duration-300 cursor-pointer"
      >
        <option value="" className="bg-gray-900 text-cyan-400">All Genres</option>
        <option value="Action" className="bg-gray-900 text-cyan-400">Action</option>
        <option value="Drama" className="bg-gray-900 text-cyan-400">Drama</option>
        <option value="Comedy" className="bg-gray-900 text-cyan-400">Comedy</option>
        <option value="Horror" className="bg-gray-900 text-cyan-400">Horror</option>
        <option value="Romance" className="bg-gray-900 text-cyan-400">Romance</option>
      </select>

      <select
        name="year"
        value={filters.year || ''}
        onChange={handleChange}
        className="px-6 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-cyan-400 font-medium focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 hover:border-cyan-400 transition-all duration-300 cursor-pointer"
      >
        <option value="" className="bg-gray-900 text-cyan-400">All Years</option>
        {Array.from({ length: 24 }, (_, i) => 2024 - i).map((y) => (
          <option key={y} value={y} className="bg-gray-900 text-cyan-400">{y}</option>
        ))}
      </select>

      <select
        name="rating"
        value={filters.rating || ''}
        onChange={handleChange}
        className="px-6 py-3 bg-gray-900 border-2 border-gray-700 rounded-lg text-cyan-400 font-medium focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 hover:border-cyan-400 transition-all duration-300 cursor-pointer"
      >
        <option value="" className="bg-gray-900 text-cyan-400">All Ratings</option>
        <option value="8" className="bg-gray-900 text-cyan-400">8+</option>
        <option value="7" className="bg-gray-900 text-cyan-400">7+</option>
        <option value="6" className="bg-gray-900 text-cyan-400">6+</option>
        <option value="5" className="bg-gray-900 text-cyan-400">5+</option>
      </select>
    </div>
  );
}

export default Filters;