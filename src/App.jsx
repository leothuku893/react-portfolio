import { useState } from 'react'
import { Header } from './Header'
import { SearchBar } from './SearchBar'
import { ProjectList } from './ProjectList'
import { Footer } from './Footer'
import AddProjectForm from './AddProjectForm'
import { initialProjects } from './data/initialProjects'

const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2, 8)

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState("")

  const handleAddProject = (newProject) => {
    const projectWithId = {
      ...newProject,
      id: generateId(),
    }
    setProjects(prev => [projectWithId, ...prev])
  }

  const filteredProjects = projects.filter(project => {
    const term = searchTerm.toLowerCase().trim()
    if (term === "") return true
    return (
      project.title.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term) ||
      (project.category && project.category.toLowerCase().includes(term))
    )
  })

  return (
    <div className="app-container min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 space-y-8">
          <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr] items-start">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            <AddProjectForm onAddProject={handleAddProject} />
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-500">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} available
              {searchTerm && ` matching “${searchTerm}”`}
            </p>
          </div>

          <ProjectList projects={filteredProjects} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App