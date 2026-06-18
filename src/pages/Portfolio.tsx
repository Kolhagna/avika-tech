import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  // Extract unique categories from portfolio projects
  const categories = ['All', ...Array.from(new Set(siteConfig.portfolioProjects.map(project => project.category)))];

  const filteredProjects = filter === 'All' 
    ? siteConfig.portfolioProjects 
    : siteConfig.portfolioProjects.filter(project => project.category === filter);

  return (
    <div className="page-top pb-16 min-h-screen bg-surface-50 dark:bg-surface-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionHeading title="Our Portfolio" subtitle="Explore some of our latest projects and installations across commercial and residential spaces." />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white dark:bg-surface-800 text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-surface-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden bg-surface-200 dark:bg-surface-700">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 w-full">
                      <span className="text-primary-400 font-medium text-sm mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="text-white text-xl font-bold mb-2">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-surface-600 dark:text-surface-400 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-surface-500 dark:text-surface-400">
            No projects found for this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
