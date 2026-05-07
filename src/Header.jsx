export const Header = () => {
  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 shadow-lg shadow-indigo-200/40 text-white">
            <i className="fas fa-brush text-xl"></i>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">CreativePort</h1>
            <p className="text-sm text-slate-500">creative agency showcase</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
            <i className="fas fa-project-diagram"></i> Portfolio
          </button>
          <button type="button" className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100">
            <i className="fas fa-plus-circle"></i> Add Work
          </button>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-indigo-600 shadow-sm">
            <i className="fas fa-user-friends"></i>
          </div>
        </div>
      </div>
    </header>
  )
}
