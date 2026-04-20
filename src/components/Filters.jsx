export default function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  sort,
  onSortChange,
}) {
  const safeCategories = Array.isArray(categories) ? categories : []

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2" aria-label="Category filter">
        <button
          type="button"
          className={activeCategory === 'all' ? 'pill pill-active' : 'pill'}
          onClick={() => onCategoryChange('all')}
        >
          All
        </button>
        {safeCategories.map((c) => (
          <button
            key={c}
            type="button"
            className={activeCategory === c ? 'pill pill-active' : 'pill'}
            onClick={() => onCategoryChange(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm font-semibold text-zinc-300">
          Sort
          <select
            className="ml-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="none">Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </label>
      </div>
    </div>
  )
}
