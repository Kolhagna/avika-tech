import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';

const Testimonials = () => {
  return (
    <div className="page-top pb-16 min-h-screen bg-white dark:bg-surface-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionHeading title="Client Testimonials" subtitle="Hear what our clients and students have to say about their experience with AVIKA." />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface-50 dark:bg-surface-800 rounded-2xl p-8 relative shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-surface-200 dark:text-surface-700" />
              
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-surface-300 dark:text-surface-600'
                    }`}
                  />
                ))}
              </div>

              <p className="text-surface-700 dark:text-surface-300 mb-6 italic">
                "{testimonial.content}"
              </p>

              <div>
                <h4 className="font-bold text-surface-900 dark:text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
