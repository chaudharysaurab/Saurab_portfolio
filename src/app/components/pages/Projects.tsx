import { ExternalLink, Github, Database, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ImageWithFallback } from '@/app/components/Sigma/ImageWithFallback';

/* ---------------- Tag Colors ---------------- */
const tagColors: Record<string, string> = {
  // Programming Languages - Blue shades
  Python: "bg-blue-100 text-blue-700",
  Cpp: "bg-blue-100 text-blue-700",
  SQL: "bg-blue-100 text-blue-700",
  Java: "bg-blue-100 text-blue-700",

  // Backend/API - Violet/Purple shades
  FastAPI: "bg-violet-100 text-violet-700",
  Django: "bg-purple-100 text-purple-700",
  SQLAlchemy: "bg-violet-100 text-violet-700",
  Alembic: "bg-purple-100 text-purple-700",
  Pydantic: "bg-violet-100 text-violet-700",

  // Databases - Sky/Cyan shades
  PostgreSQL: "bg-sky-100 text-sky-700",
  SQLite: "bg-cyan-100 text-cyan-700",

  // DevOps/Tools - Teal/Emerald shades
  AWS: "bg-teal-100 text-teal-700",
  Docker: "bg-teal-100 text-teal-700",
  Git: "bg-emerald-100 text-emerald-700",
  GitHub: "bg-teal-100 text-teal-700",

  // Web/Frontend - Indigo/Slate shades
  "HTML/CSS": "bg-indigo-100 text-indigo-700",
  "Web Design": "bg-slate-100 text-slate-700",
  Figma: "bg-fuchsia-100 text-fuchsia-700",
  Netlify: "bg-indigo-100 text-indigo-700",

  // AI/ML - Green shades
  "Google Gemini": "bg-green-100 text-green-700",
};

const getTagColor = (tag: string) =>
  tagColors[tag] || "bg-gray-100 text-gray-700";

/*Types  */
type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  dataset?: string;
  image: string;
  detailedDescription: string;
  features: string[];
};

/* Data  */
const projects: Project[] = [
  {
    title: 'C++ Menu-Driven DSA Library',
    description: 'Menu-Driven DSA Library in C++ with interactive options to perform operations on arrays, stacks, queues, linked lists, trees, and sorting/searching, focusing on efficient implementation and modular design.',
    detailedDescription: 'A comprehensive C++ project that implements a Menu-Driven Data Structures and Algorithms Library. This project demonstrates core DSA concepts through an interactive console interface, allowing users to perform operations on various data structures and algorithms, strengthening problem-solving and programming skills.',
    features: [
      'Interactive menu-driven console interface',
      'Implementation of arrays, stacks, queues, and linked lists',
      'Tree operations including insertion and traversal',
      'Sorting and searching algorithms implementation',
      'Modular and efficient object-oriented designs'
    ],
    tags: ['C++', 'Data Structures', 'Algorithms', 'OOP', 'STL'],
    demo: "https://github.com/chaudharysaurab",
    image: "public/assets/projects/dsa.jpg.png"
  },
  {
    title: 'Café Website – Hosted on AWS Cloud Platform',
    description: 'Responsive café website deployed on AWS, providing menu browsing, contact features, and reliable cloud-based hosting.',
    detailedDescription: 'A fully responsive café website developed and deployed on the AWS Cloud Platform, demonstrating cloud computing and web hosting skills. The project includes frontend development, cloud deployment using AWS services, and ensures high availability, scalability, and performance. It showcases practical implementation of cloud infrastructure, website hosting, and deployment workflows.',
    features: [
      'Responsive and user-friendly website design',
      'Deployed using AWS cloud services (EC2/S3)',
      'Fast and reliable cloud hosting',
      'Menu display and contact functionality',
      'Scalable and highly available infrastructure'
    ],
    tags: ['AWS', 'Cloud Computing', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/chaudharysaurab',
    image: "public/assets/projects/cafe.png.png"
  },
  {
    title: 'Patent-Tracker',
    description: 'Cloud-based web application to track patent applications, manage records, and monitor real-time patent status with secure user authentication.',
    detailedDescription: 'Patent-Tracker is a full-stack web application designed to manage and monitor patent applications efficiently. It allows users to add, update, and track patent details such as application status, assigned examiner, filing date, and notes. The system includes secure authentication, real-time database integration, and a user-friendly dashboard. Built with modern web technologies and deployed on cloud infrastructure, it demonstrates practical implementation of backend development, database management, and cloud deployment.',
    features: [
      'Secure user authentication and login system',
      'Add, update, and delete patent records',
      'Real-time patent status tracking',
      'Cloud-based database integration (Firebase/Backend)',
      'User-friendly dashboard interface',
      'Deployed and accessible online'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Cloud Computing'],
    github: 'https://github.com/chaudharysaurab',
    image: "public/assets/projects/patent_tracker.png.png"
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - modalPosition.x,
      y: e.clientY - modalPosition.y
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setModalPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setModalPosition({ x: 0, y: 0 });
  };

  return (
    <main className="flex-1 overflow-auto">
      <div className="max-w-[1200px] mx-auto px-7 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl mb-3">Projects</h1>
          <p className="text-gray-600 text-base">
            A selection of Cloud Computing & Devops Engineer built end-to-end.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => openModal(project)}
              className="border border-gray-200 rounded-xl p-5 hover:border-black transition-all duration-300 cursor-pointer"
            >
              <h2 className="text-xl mb-2.5">{project.title}</h2>
              <p className="text-gray-600 mb-3.5 text-sm">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 text-xs rounded-full ${getTagColor(
                      tag
                    )}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-2.5">
                {/* GitHub */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all text-sm"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                )}

                {/* Demo */}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#47c584] text-white rounded-lg hover:bg-black transition-all text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                )}

                {/* Dataset */}
                {project.dataset && (
                  <a
                    href={project.dataset}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-teal-600 text-white rounded-lg hover:bg-emerald-500 transition-all text-sm"
                  >
                    <Database className="w-4 h-4" />
                    Dataset
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 backdrop-blur-[5px] flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full relative shadow-2xl border border-gray-200"
            style={{
              transform: `translate(${modalPosition.x}px, ${modalPosition.y}px)`,
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={handleMouseDown}
          >
            {/* Mac-style Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 left-4 w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-all z-10 shadow-md flex items-center justify-center"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <X className="w-2 h-2 text-white" strokeWidth={3} />
            </button>

            {/* Horizontal Layout */}
            <div className="flex">
              {/* Left Side - Image */}
              <div className="w-2/5 flex-shrink-0">
                <ImageWithFallback
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover rounded-l-2xl"
                />
              </div>

              {/* Right Side - Content */}
              <div className="w-3/5 p-6 flex flex-col">
                <h2 className="text-2xl font-bold mb-3">{selectedProject.title}</h2>

                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {selectedProject.detailedDescription}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h3 className="text-base font-semibold mb-2">Key Features</h3>
                  <ul className="space-y-1">
                    {selectedProject.features.slice(0, 4).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-[#47c584] mt-0.5">•</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <h3 className="text-base font-semibold mb-2">Technologies</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-2 py-0.5 text-xs rounded-full ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-auto pt-3">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-all text-sm"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}

                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 bg-[#47c584] text-white rounded-lg hover:bg-black transition-all text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  )}

                  {selectedProject.dataset && (
                    <a
                      href={selectedProject.dataset}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-emerald-500 transition-all text-sm"
                    >
                      <Database className="w-4 h-4" />
                      Dataset
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}