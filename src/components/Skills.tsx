export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'HTML & CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Django', level: 80 },
        { name: 'FastAPI', level: 75 },
      ],
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MySQL', level: 75 },
        { name: 'MongoDB', level: 70 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'WordPress', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-6 pb-2 border-b-2 border-teal-600">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-teal-500 to-cyan-600 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-teal-50 rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
              Languages
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🇬🇧</div>
                <div className="font-medium text-gray-900">English</div>
                <div className="text-sm text-gray-600">Fluent</div>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🇮🇳</div>
                <div className="font-medium text-gray-900">Hindi</div>
                <div className="text-sm text-gray-600">Native</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
