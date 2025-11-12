import { ExternalLink, Github, ChevronRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: '',
      description:
        'A React.js app that utilized the TMDB API to load and present live data for 10,000+ films. Developed a responsive, easy-to-use interface with search functionality, filtering, and dynamic routing support.',
      tech: ['React.js', 'TMDB API', 'Tailwind CSS', 'React Router'],
        image:'' ,
      
      github: 'https://github.com/rahulmathpal/movie-explorer',
      live: 'https://movie-explorer-rahul.vercel.app',
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      title: 'Huffman Coding Visualizer',
      description:
        'An Interactive Huffman coding visualizer using React.js, improving algorithm learning efficiency for 1,000+ users. Implemented real-time adaptive and static Huffman algorithms, reducing encoded text size by up to 60%.',
      tech: ['React.js', 'Material UI', 'JavaScript'],
      image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com/rahulmathpal/huffman-visualizer',
      live: 'https://huffman-visualizer-rahul.vercel.app',
      gradient: 'from-blue-500 to-purple-600',
    },
    {
      title: '',
      description:
        'A smart, responsive trip planning website that helps users easily plan their journeys. Integrated Gemini AI to create personalized travel itineraries, suggest hotels, and recommend nearby attractions with interactive maps.',
      tech: ['React', 'Gemini AI', 'Firebase', 'TailwindCSS'],
      image: 'https://www.pexels.com/photo/man-standing-on-a-rock-1271619/',
      github: 'https://github.com/rahulmathpal/trip-mind-ai',
      live: 'https://trip-mind-ai.vercel.app',
      gradient: 'from-purple-600 to-pink-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects that demonstrate my skills
            and passion for development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-900 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-sm bg-slate-800 text-cyan-400 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                  >
                    <Github size={20} />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>

              <div className={`h-1 bg-gradient-to-r ${project.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/rahulmathpal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-300 group"
          >
            <span>View More Projects on GitHub</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
