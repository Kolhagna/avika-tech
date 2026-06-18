import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, Award, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

const Training = () => {
  return (
    <div className="page-top pb-16 min-h-screen bg-surface-50 dark:bg-surface-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <SectionHeading title="CNC Training Programs" subtitle="Equip yourself with industry-relevant skills. Learn from experts on real industrial machines." />
        </div>

        {/* Training Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {siteConfig.trainingPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-surface-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-surface-100 dark:border-surface-700 relative overflow-hidden"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-primary-600 dark:bg-primary-500"></div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
                  {program.title}
                </h3>
                <div className="flex flex-wrap gap-3 text-sm text-surface-600 dark:text-surface-400 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {program.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1.5" />
                    {program.mode}
                  </div>
                </div>
                <p className="text-surface-700 dark:text-surface-300">
                  {program.description}
                </p>
              </div>

              <div className="flex-grow">
                <h4 className="font-semibold text-surface-900 dark:text-white mb-3">Curriculum Highlights:</h4>
                <ul className="space-y-2 mb-6">
                  {program.curriculum.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-surface-600 dark:text-surface-400">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-surface-100 dark:border-surface-700">
                <div className="flex items-center text-sm font-medium text-surface-900 dark:text-white mb-6">
                  <Award className="w-5 h-5 text-yellow-500 mr-2" />
                  {program.certification}
                </div>
                <Button className="w-full justify-center">
                  Enroll Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Registration Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-primary-900 dark:bg-surface-800 rounded-3xl overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-12 flex flex-col justify-center text-white">
              <h2 className="text-3xl font-bold mb-4">Start Your CNC Journey</h2>
              <p className="text-primary-100 dark:text-surface-300 mb-8 text-lg">
                Join our next batch and get hands-on experience with industrial CNC machines. Fill out the form to register your interest and our academic counselor will contact you.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-800 dark:bg-surface-700 flex items-center justify-center mr-4">
                    <span className="font-bold text-sm">1</span>
                  </div>
                  <span>Submit the registration form</span>
                </li>
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-800 dark:bg-surface-700 flex items-center justify-center mr-4">
                    <span className="font-bold text-sm">2</span>
                  </div>
                  <span>Counseling session to choose the right program</span>
                </li>
                <li className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-800 dark:bg-surface-700 flex items-center justify-center mr-4">
                    <span className="font-bold text-sm">3</span>
                  </div>
                  <span>Secure your seat and start learning</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white dark:bg-surface-900 p-10 lg:p-12">
              <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-6">Registration Form</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-300 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-300 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="+91"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-300 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="program" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Interested Program</label>
                  <select
                    id="program"
                    className="w-full px-4 py-2.5 rounded-lg border border-surface-300 dark:border-surface-700 bg-white dark:bg-surface-800 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select a program</option>
                    {siteConfig.trainingPrograms.map(program => (
                      <option key={program.id} value={program.id}>{program.title}</option>
                    ))}
                  </select>
                </div>

                <Button type="submit" className="w-full justify-center mt-2">
                  Submit Request <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Training;
