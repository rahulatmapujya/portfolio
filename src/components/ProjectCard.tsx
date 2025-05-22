import React from 'react';
import { FaPlay, FaGithub } from 'react-icons/fa';

// Define the Project interface
export interface Project {
  name: string;
  description: string;
  technologies: string[];
  image: string;
  liveLink?: string;
  sourceLink?: string;
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { name, description, technologies, image, liveLink, sourceLink } = project;

  // Style for the card background with gradient overlay
  const cardStyle = {
    backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.1), rgba(26, 26, 46, 0.3)), url(${image})`,
  };

  return (
    <div className="project-card cosmic-card" style={cardStyle}>
      <div className="project-name-container">
        <h3 className="text-xl font-bold text-white">{name}</h3>
      </div>
      <div className="card-content-overlay">
        <div className="content-scroll-wrapper"> {/* Added for potential scrolling of content */}
          <p className="description-truncate text-gray-300 text-sm mb-3">{description}</p>
          <div className="tech-tags-container mb-3">
            {technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
          <div className="project-links">
            {liveLink && liveLink !== "#" && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label={`${name} - Live Demo`}
              >
                <FaPlay />
              </a>
            )}
            {sourceLink && sourceLink !== "#" && (
              <a
                href={sourceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label={`${name} - Source Code`}
              >
                <FaGithub />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
