import { Download } from 'lucide-react'
import { portfolioContent } from '../data/portfolioContent'

export function About() {
  return (
    <section id="about" className="bg-primary text-accent flex items-center" style={{ minHeight: 'var(--about-height, 100vh)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center stagger-fade-in">
          <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl rotate-in">
            {portfolioContent.name}
          </h1>
          <h2 className="text-3xl tracking-tight font-extrabold sm:text-4xl md:text-4xl mt-4 text-text">
            {portfolioContent.title}
          </h2>
          <p className="mt-3 text-xl text-text sm:mt-4 max-w-2xl mx-auto">
            {portfolioContent.about}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="/portfolio/resume_Rahul_Atmapujya.pdf"
              download
              className="inline-flex items-center px-6 py-3 border border-text text-base font-medium rounded-md text-accent hover:bg-accent hover:text-primary hover-lift"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Skills Constellation Section */}
      <div className="skills-constellation-container w-full"> {/* Ensure it takes width for centering content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Consistent content width */}
          <h2 className="text-3xl font-bold text-center mb-16 text-accent rotate-in reveal-on-scroll">
            My Skillset Constellation
          </h2>
          <div className="constellation-map relative w-full max-w-4xl mx-auto aspect-video sm:aspect-[2.35/1] md:min-h-[450px]"> 
            {portfolioContent.skills.map((skill, index) => {
              // Basic pseudo-random but somewhat stable positioning based on index and category length
              const xPos = (index * 30 + (skill.category.length % 10) * 3) % 85 + 5;
              const yPos = (index * 20 + (skill.category.length % 15) * 2) % 75 + 10;
              
              return (
                <div 
                  key={skill.category} 
                  className="skill-star-main group" 
                  style={{ 
                    top: `${yPos}%`, 
                    left: `${xPos}%`,
                    animationDelay: `${index * 0.1}s` // For staggered fade-in if desired
                  }}
                >
                  <span className="star-label">{skill.category}</span>
                  <div className="skill-details-tooltip"> {/* Removed group-hover from here for direct CSS control */}
                    <p className="font-semibold mb-1">Details:</p>
                    {skill.details}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}