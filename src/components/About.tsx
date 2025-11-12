import { Code2, Database, Palette, Rocket } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'React.js, TypeScript, Tailwind CSS, JavaScript',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Node.js, Express.js, Python, PostgreSQL, MongoDB, Firebase',
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: Palette,
      title: 'Tools & Technologies',
      description: 'Figma, Docker, Git, GitHub, Postman, Vercel',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Rocket,
      title: 'Specialties',
      description: 'REST APIs, Data Structures, Algorithms, Responsive Design',
      color: 'from-pink-500 to-red-500',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A passionate software developer with expertise in building scalable web applications
            and creating seamless user experiences. I love turning ideas into reality through code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-slate-800 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${skill.color} mb-4`}>
                <skill.icon size={28} className="text-white" />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-white">{skill.title}</h3>
              <p className="text-gray-400">{skill.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-6 text-white">About Me</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm a passionate Computer Science engineer currently pursuing my B.Tech at Graphic Era Hill University, Bhimtal with a CGPA of 7.5/10. I have hands-on experience in full-stack development using React.js, Node.js, and REST APIs, with a strong foundation in data structures, algorithms, and delivering clean, user-centered solutions.
              </p>
              <p>
                As a Web Developer Intern at Oasis Infobyte, I gained valuable experience with FastAPI and Docker, enhancing deployment speed by 20% for development builds. I've built 5+ responsive landing pages and 2+ mini web applications, optimizing frontend performance and user experience through clean code and thoughtful UI/UX principles.
              </p>
              <p>
                When I'm not coding, you'll find me solving algorithmic problems on LeetCode (350+ problems solved, rated 1500+), participating in coding competitions and hackathons, or exploring new technologies to expand my skill set.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
