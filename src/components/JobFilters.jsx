


const JobFilters = ({
  search,
  setSearch,
  city,
  setCity,
  category,
  setCategory,
  cities,
  categories,
}) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 mb-10">
      <div className="grid md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            border
            border-slate-300
            rounded-lg
            px-4
            py-3
            outline-none
          "
        />

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="
            border
            border-slate-300
            rounded-lg
            px-4
            py-3
          "
        >
          <option value="">All Cities</option>

          {cities.map((city) => (
            <option key={city}>
              {city}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            border
            border-slate-300
            rounded-lg
            px-4
            py-3
          "
        >
          <option value="">All Categories</option>

          {categories.map((category) => (
            <option key={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default JobFilters;