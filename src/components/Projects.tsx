import { portfolioContent } from '../data/portfolioContent';
import ProjectCard, { Project } from './ProjectCard'; // Import ProjectCard and Project type

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20 bg-primary text-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-text sm:text-4xl mb-12 rotate-in reveal-on-scroll">
          My Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioContent.projects.map((project, index) => (
            <ProjectCard key={index} project={project as Project} />
          ))}
        </div>
      </div>
    </section>
  );
}