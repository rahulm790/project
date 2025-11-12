import { GraduationCap, Award, BookOpen, Code } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Technology - Computer Science & Engineering',
      institution: 'Graphic Era Hill University, Bhimtal, Uttarakhand',
      year: 'Expected June 2026',
      description:
        'CGPA: 7.5/10. Relevant Coursework: Artificial Intelligence, Machine Learning, Software Engineering, Computer Networks, Operating Systems, Database Management Systems, Computer Architecture, Data Structure and Algorithms',
      icon: GraduationCap,
      color: 'from-cyan-400 to-blue-500',
    },
    {
      degree: 'Web Developer Intern',
      institution: 'Oasis Infobyte (Remote)',
      year: 'Jun 2024 - Sep 2024',
      description:
        'Gained experience with FastAPI and Docker, enhancing deployment speed by 20%. Built 5+ responsive landing pages and 2+ mini web apps, improved frontend performance and user experience.',
      icon: BookOpen,
      color: 'from-blue-500 to-purple-600',
    },
  ];

  const certifications = [
    {
      title: 'Python Programming',
      issuer: 'ICT Academy',
      year: '2023',
      icon: Award,
    },
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      year: '2023',
    },
    {
      title: 'LeetCode - 350+ Problems Solved',
      issuer: 'Rated 1500+',
      year: '2024',
    },
    {
      title: 'Multiple Hackathon Participation',
      issuer: 'Inter-college Competitions',
      year: '2023-2024',
    },
  ];

  const courses = [
    'React.js Development',
    'Node.js & Express.js',
    'Data Structures & Algorithms',
    'REST API Design',
    'Docker & Containerization',
    'Database Management Systems',
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Education & Learning
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Continuous learning is at the core of my journey as a developer. Here's my academic
            background and ongoing education.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="group bg-slate-800 rounded-xl p-8 hover:transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="flex flex-col md:flex-row items-start gap-6 relative z-10">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${edu.color} flex-shrink-0`}>
                  <edu.icon size={32} className="text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-white mb-2 md:mb-0">{edu.degree}</h3>
                    <span className="text-cyan-400 font-semibold">{edu.year}</span>
                  </div>
                  <p className="text-xl text-gray-300 mb-3">{edu.institution}</p>
                  <p className="text-gray-400 leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
                <Award size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">{cert.title}</h4>
                    <p className="text-gray-400 text-sm">{cert.issuer}</p>
                    <p className="text-cyan-400 text-sm mt-1">{cert.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500">
                <Code size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Recent Courses</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {courses.map((course, index) => (
                <div
                  key={index}
                  className="px-4 py-3 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors duration-300 text-gray-300"
                >
                  {course}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg">
              <p className="text-gray-300 text-sm leading-relaxed">
                <span className="text-cyan-400 font-semibold">Always Learning:</span> I dedicate
                time each week to learning new technologies and staying current with industry trends.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
