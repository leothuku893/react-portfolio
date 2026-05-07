export const ProjectCard = ({ project }) => {
  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/600x400/818cf8/ffffff?text=Creative+Work"
  }

  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_20px_40px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(15,23,42,0.12)]">
      <div className="relative overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
          onError={handleImageError}
        />
        <div className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white shadow-lg shadow-indigo-500/20">
          {project.category || 'Uncategorized'}
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
          {project.date && <span className="text-sm text-slate-500">{project.date}</span>}
        </div>
        <p className="min-h-[3rem] text-sm leading-6 text-slate-600">{project.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            <i className="fas fa-tag"></i> {project.category || 'Uncategorized'}
          </span>
          <button className="rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl">
            View Case <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
    </article>
  )
}
