import { Heart, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">
                Bhavna Yadav<span className="text-teal-500"></span>
              </h3>
              <p className="text-gray-400">Full Stack Developer</p>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://github.com/BY-ninja"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-500 transition-all hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/bhavnayadav-70a315243"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-500 transition-all hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:bhavidfgtg@gmail.com"
                className="text-gray-400 hover:text-teal-500 transition-all hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              Made with <Heart size={16} className="text-red-500" /> by Bhavna Yadav © {currentYear}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
