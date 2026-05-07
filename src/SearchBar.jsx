export const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <section className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white/90 p-6 shadow-[0_24px_64px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-2">Search projects</p>
          <h2 className="text-2xl font-semibold text-slate-900">Find work that inspires</h2>
        </div>
        <div className="relative">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, category, or description"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        </div>
      </div>
    </section>
  )
}
