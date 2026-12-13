import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../../data/projects';

const Projects = () => {
  const [filter, setFilter] = useState<string>('all');
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: 0.1 * i,
        duration: 0.5
      }
    })
  };

  return (
    <section id="projects" className="py-20 bg-background-secondary">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
          custom={0}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-24 h-1 bg-accent-blue mx-auto mb-6"></div>
          <p className="text-text-secondary max-w-3xl mx-auto">
            Explore my portfolio of projects across different domains and technologies.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
          custom={1}
        >
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'all' 
                ? 'bg-accent-blue text-black' 
                : 'bg-background-accent text-text-secondary hover:text-text-primary'
            }`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'frontend' 
                ? 'bg-accent-blue text-black' 
                : 'bg-background-accent text-text-secondary hover:text-text-primary'
            }`}
            onClick={() => setFilter('frontend')}
          >
            Frontend
          </button>
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'ml' 
                ? 'bg-accent-blue text-black' 
                : 'bg-background-accent text-text-secondary hover:text-text-primary'
            }`}
            onClick={() => setFilter('ml')}
          >
            Machine Learning
          </button>
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === 'ai' 
                ? 'bg-accent-blue text-black' 
                : 'bg-background-accent text-text-secondary hover:text-text-primary'
            }`}
            onClick={() => setFilter('ai')}
          >
            AI
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card relative rounded-lg overflow-hidden shadow-lg bg-background-primary h-[400px] group"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeInUpVariants}
                custom={index + 2}
                layout
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-primary to-transparent opacity-70"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary line-clamp-3 mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className={`tech-tag ${
                          project.category === 'frontend' ? 'bg-accent-blue/10 text-accent-blue' :
                          project.category === 'ml' ? 'bg-accent-purple/10 text-accent-purple' :
                          'bg-accent-green/10 text-accent-green'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between">
                    <a 
                      href={project.demoUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
                      aria-label="Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-text-secondary text-lg">
              No projects found in this category. Please check back later!
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;