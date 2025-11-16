import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'RK Innovate',
      location: 'Gandhinagar, Gujarat',
      position: 'Full Stack Web Developer',
      period: 'Dec 2024 - Present',
      current: true,
      responsibilities: [
        'Developing and maintaining full-stack applications using React.js and Django with REST APIs',
        'Designed responsive UIs and optimized website performance and SEO for WordPress-based projects',
        'Integrated CRM automations and third-party APIs to streamline marketing and lead-tracking workflows',
      ],
    },
    {
      company: 'LEH',
      location: 'Bhopal',
      position: 'Inhance Skills',
      period: 'Aug 2024 - Oct 2024',
      current: false,
      responsibilities: [
        'Strengthened backend development skills using Django while contributing to full-stack projects',
        'Worked on real-world applications focusing on clean UI, efficient API handling, and responsive design',
      ],
    },
    {
      company: 'Trusted Communities Pvt. Ltd.',
      location: 'Kudasan, Gandhinagar, Gujarat',
      position: 'Software Developer Trainee',
      period: 'Dec 2023 - July 2024',
      current: false,
      responsibilities: [
        'Developed and tested web pages using React.js, JavaScript, and WordPress',
        'Created and maintained websites with Notion-based content management and user flow testing',
        'Gained practical experience in frontend implementation and full project lifecycle',
        'Developed WordPress website for internal use with custom themes and plugins',
      ],
    },
  ];

  const education = {
    degree: 'B.Tech – Information Technology',
    institution: 'University Institute of Technology, RGPV, Bhopal',
    period: '2019 - 2023',
    school: 'Govt. SultaniA Girls Hr. Sec. School, Bhopal',
    schoolPeriod: '2016 - 2018',
  };

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
              <Briefcase className="mr-3 text-teal-600" size={28} />
              Work Experience
            </h3>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 md:p-8 hover:shadow-xl transition-shadow relative"
                >
                  {exp.current && (
                    <span className="absolute top-16 right-6 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Current
                    </span>
                  )}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{exp.position}</h4>
                      <p className="text-lg text-teal-600 font-medium mb-2">{exp.company}</p>
                      <p className="text-sm text-gray-600">{exp.location}</p>
                    </div>
                    <div className="flex items-center text-gray-600 mt-2 md:mt-0">
                      <Calendar size={16} className="mr-2" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-teal-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">Education</h3>
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
              <div className="mb-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">{education.degree}</h4>
                <p className="text-lg text-teal-600 font-medium mb-2">{education.institution}</p>
                <div className="flex items-center text-gray-600">
                  <Calendar size={16} className="mr-2" />
                  <span className="text-sm">{education.period}</span>
                </div>
              </div>
              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Higher Secondary</h4>
                <p className="text-gray-700 mb-1">{education.school}</p>
                <div className="flex items-center text-gray-600">
                  <Calendar size={16} className="mr-2" />
                  <span className="text-sm">{education.schoolPeriod}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
