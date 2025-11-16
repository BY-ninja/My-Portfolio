import { Code2, Rocket, Users } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices',
    },
    {
      icon: Rocket,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks in the evolving tech landscape',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach to problem-solving and project delivery',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            About Me
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I'm a Full Stack Web Developer with a strong foundation in both frontend and backend
              technologies. With a B.Tech in Information Technology from RGPV Bhopal, I specialize
              in building responsive, user-friendly web applications using React.js, Django, and FastAPI.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              My experience spans from developing eCommerce platforms to creating internal tools
              and CRM integrations. I'm passionate about writing clean, efficient code and staying
              updated with the latest web technologies.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Currently, I'm seeking opportunities to contribute to innovative projects where I can
              apply my skills in full-stack development, API integration, and modern web frameworks
              while continuing to grow as a developer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="text-teal-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
