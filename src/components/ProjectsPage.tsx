import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, Github, Code2, Layers, Server, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

type ProjectCategory = 'All' | 'Frontend' | 'Backend' | 'Full-Stack';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  category: ProjectCategory;
  tech: string[];
  github?: string;
  demo?: string;
  year: string;
  highlights: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Archivia',
    description: 'Enterprise document management system with advanced search and version control',
    longDescription: 'A comprehensive document management solution built for large organizations. Features include OCR text extraction, full-text search with Elasticsearch, version control, role-based access control, and real-time collaboration. The system handles millions of documents with high performance and security.',
    image: 'https://images.unsplash.com/photo-1761593280919-766a4acbcfca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYyMDI0NjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Full-Stack',
    tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Elasticsearch', 'Docker', 'AWS S3'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    year: '2024',
    highlights: ['OCR Integration', 'Real-time Search', 'Version Control', 'RBAC Security'],
  },
  {
    id: 2,
    title: 'Portfolio Site',
    description: 'Modern portfolio website with dynamic content and interactive animations',
    longDescription: 'A cutting-edge portfolio website showcasing projects and skills with stunning animations and interactive elements. Built with the latest web technologies, featuring smooth page transitions, parallax effects, and a custom CMS for easy content management.',
    image: 'https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGV8ZW58MXx8fHwxNzYxOTUwNzAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Frontend',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    year: '2024',
    highlights: ['Smooth Animations', 'Responsive Design', 'Dark Mode', 'SEO Optimized'],
  },
  {
    id: 3,
    title: 'MASAF Ippica',
    description: 'Government platform for horse racing management and regulatory compliance',
    longDescription: 'A specialized platform for the Italian Ministry of Agriculture managing horse racing licenses, competitions, and regulatory compliance. The system integrates with multiple external APIs, handles complex business rules, and provides real-time reporting for stakeholders.',
    image: 'https://images.unsplash.com/photo-1651129522359-ce483a8263a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXNrJTIwbWFuYWdlbWVudCUyMGFwcHxlbnwxfHx8fDE3NjE5OTAxMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Full-Stack',
    tech: ['Angular', 'Spring Boot', 'Oracle DB', 'Keycloak', 'Jenkins', 'OpenShift'],
    year: '2023',
    highlights: ['Government Compliance', 'API Integration', 'Complex Business Logic', 'High Security'],
  },
  {
    id: 4,
    title: 'LeetCode Demos',
    description: 'Collection of algorithm implementations and coding challenge solutions',
    longDescription: 'A comprehensive collection of algorithmic solutions and data structure implementations. Each solution is optimized for performance and includes detailed explanations, time/space complexity analysis, and multiple approaches to problem-solving.',
    image: 'https://images.unsplash.com/photo-1744782211816-c5224434614f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNoYXJ0fGVufDF8fHx8MTc2MjAyNTkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Backend',
    tech: ['Java', 'Python', 'Data Structures', 'Algorithms', 'JUnit'],
    github: 'https://github.com',
    year: '2024',
    highlights: ['100+ Solutions', 'Optimized Code', 'Detailed Comments', 'Test Coverage'],
  },
  {
    id: 5,
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with payment integration and admin dashboard',
    longDescription: 'A complete e-commerce solution with product catalog, shopping cart, payment processing, order management, and comprehensive admin panel. Features include real-time inventory tracking, multi-currency support, and integration with major payment gateways.',
    image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2MTk1OTk5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Full-Stack',
    tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Stripe', 'Redis', 'Docker'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    year: '2023',
    highlights: ['Payment Integration', 'Real-time Inventory', 'Admin Dashboard', 'Multi-currency'],
  },
  {
    id: 6,
    title: 'Task Management System',
    description: 'Collaborative task tracker with real-time updates and team features',
    longDescription: 'An enterprise-grade task management system with real-time collaboration features. Includes kanban boards, gantt charts, time tracking, team chat, file sharing, and advanced reporting. Built for teams of all sizes with scalability in mind.',
    image: 'https://images.unsplash.com/photo-1629697776809-f37ceac39e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXB8ZW58MXx8fHwxNzYyMDI3NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Full-Stack',
    tech: ['Angular', 'Spring Boot', 'WebSocket', 'MongoDB', 'Redis', 'Kubernetes'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    year: '2024',
    highlights: ['Real-time Updates', 'Kanban Boards', 'Time Tracking', 'Team Chat'],
  },
];

const categories: ProjectCategory[] = ['All', 'Frontend', 'Backend', 'Full-Stack'];

const categoryIcons = {
  All: Layers,
  Frontend: Code2,
  Backend: Server,
  'Full-Stack': Layers,
};

export function ProjectsPage({ onBackToHome }: { onBackToHome: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen relative" style={{ background: '#0a0e27' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            onClick={onBackToHome}
            className="mb-8 flex items-center gap-2 px-4 py-2 rounded-lg border group"
            style={{
              background: 'rgba(26, 31, 58, 0.5)',
              borderColor: 'rgba(0, 255, 65, 0.3)',
              color: '#00ff41',
            }}
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </motion.button>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h1
              className="mb-4"
              style={{
                fontSize: '4rem',
                fontWeight: 700,
                color: '#e0e0e0',
                textShadow: '0 0 30px rgba(0,255,65,0.5)',
              }}
            >
              My Projects
            </h1>
            <p
              className="text-[#b0b0b0] max-w-2xl mx-auto"
              style={{ fontSize: '1.25rem' }}
            >
              A collection of applications, experiments and full-stack works
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-0 z-40 backdrop-blur-xl border-b py-6 px-6" style={{ borderColor: 'rgba(255, 255, 255, 0.1)', background: 'rgba(10, 14, 39, 0.8)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const isActive = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg border transition-all duration-300"
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(0,255,65,0.2) 0%, rgba(0,255,255,0.1) 100%)'
                      : 'rgba(26, 31, 58, 0.5)',
                    borderColor: isActive ? '#00ff41' : 'rgba(255, 255, 255, 0.1)',
                    color: isActive ? '#00ff41' : '#b0b0b0',
                    boxShadow: isActive ? '0 0 20px rgba(0,255,65,0.3)' : 'none',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                  <span style={{ fontWeight: isActive ? 600 : 400 }}>
                    {category}
                  </span>
                  {category === 'All' && (
                    <Badge
                      variant="secondary"
                      style={{
                        background: isActive ? '#00ff41' : 'rgba(255, 255, 255, 0.1)',
                        color: isActive ? '#0a0e27' : '#808080',
                        border: 'none',
                      }}
                    >
                      {projects.length}
                    </Badge>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div
                    className="rounded-xl overflow-hidden border backdrop-blur-sm h-full flex flex-col"
                    style={{
                      background: 'rgba(26, 31, 58, 0.5)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full"
                      >
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Year badge */}
                      <div
                        className="absolute top-4 right-4 px-3 py-1 rounded-full backdrop-blur-md"
                        style={{
                          background: 'rgba(0, 0, 0, 0.6)',
                          color: '#00ff41',
                          border: '1px solid rgba(0, 255, 65, 0.3)',
                        }}
                      >
                        {project.year}
                      </div>

                      {/* Overlay gradient */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(180deg, transparent 0%, rgba(10,14,39,0.95) 100%)',
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Category badge */}
                      <div className="mb-3">
                        <span
                          className="inline-block px-3 py-1 rounded-md"
                          style={{
                            background: 'rgba(0, 255, 255, 0.1)',
                            color: '#00ffff',
                            fontSize: '0.75rem',
                            border: '1px solid rgba(0, 255, 255, 0.3)',
                          }}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="mb-2"
                        style={{
                          fontSize: '1.5rem',
                          fontWeight: 600,
                          color: '#e0e0e0',
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="mb-4 text-[#b0b0b0] flex-1"
                        style={{ fontSize: '0.9375rem', lineHeight: 1.6 }}
                      >
                        {project.description}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded"
                            style={{
                              background: 'rgba(176, 38, 255, 0.1)',
                              color: '#b026ff',
                              fontSize: '0.75rem',
                              border: '1px solid rgba(176, 38, 255, 0.2)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span
                            className="px-2 py-1 rounded"
                            style={{
                              background: 'rgba(255, 255, 255, 0.05)',
                              color: '#808080',
                              fontSize: '0.75rem',
                            }}
                          >
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {project.github && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            style={{
                              borderColor: '#00ff41',
                              color: '#00ff41',
                              background: 'transparent',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.github, '_blank');
                            }}
                          >
                            <Github size={16} className="mr-2" />
                            Code
                          </Button>
                        )}
                        {project.demo && (
                          <Button
                            size="sm"
                            className="flex-1"
                            style={{
                              background: '#00ff41',
                              color: '#0a0e27',
                              border: 'none',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.demo, '_blank');
                            }}
                          >
                            <ExternalLink size={16} className="mr-2" />
                            Demo
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Bottom accent */}
                    <motion.div
                      className="h-1"
                      style={{
                        background: 'linear-gradient(90deg, #00ff41 0%, #00ffff 50%, #b026ff 100%)',
                      }}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>

                  {/* Glow effect */}
                  <motion.div
                    className="absolute -inset-1 rounded-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(0,255,65,0.2) 0%, transparent 70%)',
                      filter: 'blur(20px)',
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-[#808080]" style={{ fontSize: '1.125rem' }}>
                No projects found in this category
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(10px)' }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border"
              style={{
                background: 'rgba(26, 31, 58, 0.95)',
                borderColor: 'rgba(0, 255, 65, 0.3)',
                boxShadow: '0 0 50px rgba(0, 255, 65, 0.3)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border z-10"
                style={{
                  background: 'rgba(10, 14, 39, 0.9)',
                  borderColor: '#00ff41',
                  color: '#00ff41',
                }}
              >
                <X size={20} />
              </button>

              {/* Image */}
              <div className="relative h-80 overflow-hidden rounded-t-2xl">
                <ImageWithFallback
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 50%, rgba(26, 31, 58, 0.95) 100%)',
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="px-3 py-1 rounded-md"
                      style={{
                        background: 'rgba(0, 255, 255, 0.1)',
                        color: '#00ffff',
                        fontSize: '0.875rem',
                        border: '1px solid rgba(0, 255, 255, 0.3)',
                      }}
                    >
                      {selectedProject.category}
                    </span>
                    <span className="text-[#808080]">{selectedProject.year}</span>
                  </div>

                  <h2
                    className="mb-4"
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 700,
                      color: '#e0e0e0',
                      textShadow: '0 0 20px rgba(0,255,65,0.3)',
                    }}
                  >
                    {selectedProject.title}
                  </h2>

                  <p
                    className="text-[#b0b0b0]"
                    style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
                  >
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h3
                    className="mb-4"
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: '#e0e0e0',
                    }}
                  >
                    Key Features
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedProject.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg"
                        style={{
                          background: 'rgba(0, 255, 65, 0.05)',
                          border: '1px solid rgba(0, 255, 65, 0.2)',
                        }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: '#00ff41' }}
                        />
                        <span className="text-[#d0d0d0]">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-8">
                  <h3
                    className="mb-4"
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: '#e0e0e0',
                    }}
                  >
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-lg"
                        style={{
                          background: 'rgba(176, 38, 255, 0.1)',
                          color: '#b026ff',
                          border: '1px solid rgba(176, 38, 255, 0.3)',
                          fontSize: '0.9375rem',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  {selectedProject.github && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1"
                      style={{
                        borderColor: '#00ff41',
                        color: '#00ff41',
                        background: 'transparent',
                      }}
                      onClick={() => window.open(selectedProject.github, '_blank')}
                    >
                      <Github size={20} className="mr-2" />
                      View Code
                    </Button>
                  )}
                  {selectedProject.demo && (
                    <Button
                      size="lg"
                      className="flex-1"
                      style={{
                        background: '#00ff41',
                        color: '#0a0e27',
                        border: 'none',
                        boxShadow: '0 0 20px rgba(0, 255, 65, 0.4)',
                      }}
                      onClick={() => window.open(selectedProject.demo, '_blank')}
                    >
                      <ExternalLink size={20} className="mr-2" />
                      Live Demo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
