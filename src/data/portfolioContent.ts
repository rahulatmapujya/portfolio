export const portfolioContent = {
  name: "Rahul Atmapujya",
  title: "Senior Software Engineer",
  about: "Senior Software Engineer with 8+ years of expertise in SharePoint development and Microsoft technologies. Proven ability to design scalable solutions, lead projects, and drive innovation to meet business objectives.",
  resumeLink: "https://atmapujyar.github.io/portfolio/resume_Rahul_Atmapujya.pdf",
  navItems: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" }
  ],
  skills: [
    { category: "SharePoint & M365", details: "SharePoint Online, SharePoint On-Premise 2013, SPFx, Microsoft Graph, Power Apps, Power Automate, PnP PowerShell" },
    { category: "Frontend Development", details: "HTML5, CSS3, JavaScript (ES6+), React, TypeScript, Tailwind CSS, SPFx (React)" },
    { category: "Backend Development", details: "C#, .NET Framework, Node.js, Azure Functions, REST APIs" },
    { category: "Cloud & DevOps", details: "Azure (App Services, Functions, OpenAI Studio, AI Search), Azure DevOps, Git, CI/CD" },
    { category: "Development Tools", details: "VS Code, Visual Studio, SharePoint Designer, Postman" },
    { category: "Methodologies & Soft Skills", details: "Agile, Scrum, Client Communication, Requirements Analysis, Mentorship, Problem-solving, Team Collaboration" }
  ],
  experience: [
    {
      title: "Senior Software Engineer",
      company: "Agreeya Solutions",
      location: "Noida, India",
      period: "June 2023 - Present",
      description: "As a Senior Software Engineer at Agreeya Solutions, I lead the design, development, and deployment of advanced SharePoint and Microsoft-based solutions that drive business efficiency and innovation. My role involves close collaboration with stakeholders to understand their requirements, mentoring junior developers to foster a culture of best practices and high-quality code, and ensuring the timely delivery of projects within budget. Additionally, I focus on automating business processes to reduce manual effort and optimizing performance to meet the highest standards of user experience and satisfaction."
    },
    {
      title: "Senior Associate | Associate | Programmer Associate",
      company: "Cognizant",
      location: "Amsterdam, The Netherlands | Pune, India",
      period: "May 2016 - June 2023",
      description: "Over my seven-year tenure at Cognizant, I advanced from a Junior to a Senior SharePoint Developer, mastering core technologies and leading complex projects. Initially, I focused on building, customizing, and maintaining SharePoint sites, along with gathering client requirements and providing routine support. As a mid-level developer, I took on more advanced tasks, including designing sophisticated solutions, creating custom web parts, and integrating with other systems. I was actively involved in code reviews, performance optimization, and best practices development. In my senior role, I led the development of advanced SharePoint solutions, focusing on automation, performance, and user experience improvements. A notable achievement was my on-site work in the Netherlands, where I collaborated directly with clients to create a comprehensive employee experience platform. This role also involved managing stakeholder expectations and mentoring junior developers. My contributions significantly enhanced the technical capabilities and efficiency of our SharePoint projects, driving impactful business outcomes."
    },
  ],
  projects: [
    {
      name: "AI-Powered Internal Chatbot for Enhanced Information Retrieval",
      description: "Led the development of a state-of-the-art AI-powered chatbot designed to significantly streamline information retrieval for internal users. This sophisticated solution was built using Azure OpenAI, SharePoint Framework (SPFx), Azure Functions, and Azure AI Search with the Retrieval-Augmented Generation (RAG) Framework. By integrating and leveraging internal company data, the chatbot delivers precise and contextually relevant responses, thereby dramatically improving the efficiency and accuracy of accessing critical information.",
      technologies: ["Azure OpenAI", "SharePoint Framework (SPFx)", "Azure Functions", "Azure AI Search", "Retrieval-Augmented Generation (RAG) model"],
      image: "/images/AI-Powered Internal Chatbot for Enhanced Information Retrieval.jpeg",
      liveLink: "#", 
      sourceLink: "#" 
    },
    {
      name: "Automated Data Pipeline for Financial Reporting",
      description: "Designed and implemented an automated data pipeline using Azure Data Factory, Python, and SQL Server to process and transform financial data from multiple sources. This system improved data accuracy, reduced manual effort by 80%, and provided timely insights for critical business decisions. Features included robust error handling and data validation mechanisms.",
      technologies: ["Azure Data Factory", "Python", "SQL Server", "Power BI"],
      image: "https://picsum.photos/seed/datapipeline/600/400",
      liveLink: "#",
      sourceLink: "#"
    },
    {
      name: "E-commerce Platform Enhancement",
      description: "Led a team to enhance a high-traffic e-commerce platform by integrating a new payment gateway (Stripe), optimizing product search functionality with Elasticsearch, and improving overall site performance. Resulted in a 15% increase in conversion rates and a 20% reduction in page load times. Developed custom React components for a more dynamic user experience.",
      technologies: ["React", "Node.js", "Elasticsearch", "Stripe API", "AWS (S3, EC2)"],
      image: "https://picsum.photos/seed/ecommerce/600/400",
      liveLink: "#",
      sourceLink: "#"
    },
    {
      name: "Personal Portfolio Website (This Site)",
      description: "A modern, interactive personal portfolio website built with React, TypeScript, and Tailwind CSS, showcasing skills, experience, and projects. Features a dynamic dark theme ('Deep Space Amethyst'), particle animations, and responsive design.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "tsparticles"],
      image: "https://picsum.photos/seed/portfolioweb/600/400", // Placeholder, ideally a screenshot
      liveLink: "https://atmapujyar.github.io/portfolio/", // Actual live link
      sourceLink: "https://github.com/atmapujyar/portfolio" // Assuming this is the repo
    },
  ],
  education: {
    degree: "Bachelor of Engineering in Electronics and Telecommunications",
    institution: "IET, Devi Ahilya Vishwavidyalaya",
    year: "2012 - 2016"
  },
  certifications: [
    "Developing Solutions for Microsoft Azure (AZ-204)",
    "Microsoft Power Platform Fundamentals (PL-900)",
    "Information Technology Infrastructure Library (ITIL) Certification"
  ],
  languages: ["English", "Hindi"],
  contact: {
    email: "atmapujyar@gmail.com",
    linkedin: "https://www.linkedin.com/in/rahul-atmapujya-45a26a137/"
  },
  colors: {
    primary: { name: '--color-primary', value: '#F5F5F5' },
    secondary: { name: '--color-secondary', value: '#D8D2C2' },
    accent: { name: '--color-accent', value: '#B17457' },
    text: { name: '--color-text', value: '#4A4947' }
  }
};