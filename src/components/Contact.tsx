import { Mail, Linkedin } from 'lucide-react';
import { portfolioContent } from '../data/portfolioContent';

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-primary text-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in reveal-on-scroll">
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl mb-10 rotate-in"> {/* Adjusted heading style slightly */}
            Get In Touch
          </h2>
          <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto"> {/* Lighter text color for paragraph */}
            I'm always excited to connect with new people and explore interesting opportunities.
            Whether you have a question, a project idea, or just want to say hello, feel free to reach out!
          </p>

          <div className="contact-nexus-card mx-auto">
            <h3 className="text-2xl font-semibold text-center mb-8 text-accent"> {/* Increased bottom margin */}
              Let's Connect
            </h3>
            <div className="space-y-5"> {/* Increased spacing */}
              <a 
                href={`mailto:${portfolioContent.contact.email}`} 
                className="contact-link-item group"
              >
                <Mail className="contact-icon" size={28} /> {/* Applied size from design brief */}
                <span className="contact-text">{portfolioContent.contact.email}</span>
              </a>
              <a 
                href={portfolioContent.contact.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-link-item group"
              >
                <Linkedin className="contact-icon" size={28} /> {/* Applied size from design brief */}
                <span className="contact-text">LinkedIn Profile</span>
              </a>
              {/* Placeholder for GitHub if added later */}
              {/* <a 
                href="YOUR_GITHUB_LINK_HERE" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-link-item group"
              >
                <FaGithub className="contact-icon" size={28} /> 
                <span className="contact-text">GitHub Profile</span>
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}