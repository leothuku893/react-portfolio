import { ProjectCard } from './ProjectCard'

export const ProjectList = ({ projects }) => {
  if (projects.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-[1.5rem] border border-slate-200 bg-white px-10 py-16 text-center shadow-[0_24px_64px_rgba(15,23,42,0.06)]">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-indigo-600 text-2xl">
          <i className="fas fa-folder-open"></i>
        </div>
        <h3 className="text-xl font-semibold text-slate-900">No projects found</h3>
        <p className="mt-3 text-sm leading-6 text-slate-500">Try adjusting your search or add a new project!</p>
      </div>
    )
  }
  
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
