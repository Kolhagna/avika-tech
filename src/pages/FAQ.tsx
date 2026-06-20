import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Accordion } from '../components/ui/Accordion';

import PageHero from '../components/ui/PageHero';

const FAQ = () => {
  return (
    <div className="pb-16 min-h-screen bg-surface-50 dark:bg-surface-900">
      <PageHero 
        title="Frequently Asked Questions" 
        description="Find answers to common questions about our products, services, and training programs." 
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

        <div className="space-y-12">
          {siteConfig.faqCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-surface-800 rounded-2xl shadow-sm p-6 sm:p-8"
            >
              <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">
                {category.category}
              </h2>
              <Accordion
                items={category.questions.map((q) => ({
                  title: q.q,
                  content: q.a,
                }))}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
