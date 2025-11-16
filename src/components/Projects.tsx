import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Kalakrati - Ethnic Wear eCommerce',
      description:
        'Designed and built the frontend for an ethnic wear eCommerce website specializing in bridal lehengas, sarees, suits, and gowns. Focused on creating an elegant, responsive user interface with optimized product browsing experience.',
      technologies: ['React.js', 'JavaScript', 'CSS', 'Responsive Design'],
      github: null,
      live: null,
    },
    {
      title: 'WordPress Website for TC',
      description:
        'Developed and maintained a content-driven WordPress website for internal use. Implemented custom themes, plugins, and managed content structure for efficient team collaboration.',
      technologies: ['WordPress', 'PHP', 'CSS', 'Notion CMS'],
      github: null,
      live: null,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Projects
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-700 hover:text-teal-600 transition-colors"
                      >
                        <Github size={20} />
                        <span className="text-sm font-medium">Code</span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-700 hover:text-teal-600 transition-colors"
                      >
                        <ExternalLink size={20} />
                        <span className="text-sm font-medium">Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl shadow-lg p-8 md:p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">More Projects Coming Soon!</h3>
            <p className="text-lg mb-6 text-white/90">
              I'm actively working on new projects to expand my portfolio. Check out my GitHub
              for the latest updates and contributions.
            </p>
            <a
              href="https://github.com/BY-ninja"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-teal-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all hover:scale-105"
            >
              <Github size={20} />
              Visit My GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
