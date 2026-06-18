import { motion } from 'framer-motion';
import { MapPin, Clock, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

const Careers = () => {
  return (
    <div className="page-top pb-16 min-h-screen bg-surface-50 dark:bg-surface-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionHeading title="Join Our Team" subtitle="Build a career in advanced manufacturing, design, and CNC technology with AVIKA." />
        </div>

        <div className="space-y-6">
          {siteConfig.careers.map((career, index) => (
            <motion.div
              key={career.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-surface-800 rounded-2xl shadow-sm p-6 sm:p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
                    {career.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-surface-600 dark:text-surface-400">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {career.type}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {career.location}
                    </div>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0">
                  <Button>
                    Apply Now <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              <p className="text-surface-700 dark:text-surface-300 mb-6">
                {career.description}
              </p>

              <div>
                <h4 className="font-semibold text-surface-900 dark:text-white mb-3">Requirements:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {career.requirements.map((req, i) => (
                    <li key={i} className="flex items-center text-surface-600 dark:text-surface-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-500 mr-2"></span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Careers;
