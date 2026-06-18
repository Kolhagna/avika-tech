import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';
import { CheckCircle2, Factory, Users, Target } from 'lucide-react';

const timeline = [
  { year: "2018", title: "Inception", description: "AVIKA was founded with a small workshop in Ranchi, starting with just one CNC router." },
  { year: "2020", title: "Expansion", description: "Expanded operations to include full-scale jali manufacturing and custom interior solutions." },
  { year: "2022", title: "Machine Sales", description: "Started manufacturing and supplying CNC routers to other workshops across Jharkhand and Bihar." },
  { year: "2024", title: "Training Center", description: "Launched our dedicated CNC training facility to empower the next generation of operators." },
  { year: "2026", title: "Parametric Innovation", description: "Introduced advanced 3D parametric carving and large-scale industrial CNC solutions." },
];

const values = [
  { icon: Target, title: "Precision", description: "We believe in millimeter-perfect accuracy in every cut, carve, and design." },
  { icon: CheckCircle2, title: "Quality", description: "Using only premium materials like HDHMR and high-grade woods for lasting durability." },
  { icon: Factory, title: "Innovation", description: "Constantly upgrading our machinery and techniques to stay ahead of design trends." },
  { icon: Users, title: "Collaboration", description: "Working closely with architects and designers to bring their unique visions to life." },
];

const team = [
  { name: "Rahul Kumar", role: "Founder & Lead Engineer", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400" },
  { name: "Priya Sharma", role: "Head of Design", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400" },
  { name: "Amit Patel", role: "Production Manager", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400" },
  { name: "Sneha Gupta", role: "Sales Director", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400" },
];

export default function About() {
  return (
    <div className="page-top">
      {/* Hero Section */}
      <section className="bg-surface-50 dark:bg-surface-900 py-20 border-b border-surface-200 dark:border-surface-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-surface-900 dark:text-white mb-6"
            >
              Our Story
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-surface-600 dark:text-surface-300 leading-relaxed"
            >
              {siteConfig.company.description}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Core Values" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-surface-50 dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800 text-center"
              >
                <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-surface-600 dark:text-surface-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-surface-50 dark:bg-surface-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Journey" centered />
          
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 dark:bg-primary-900/50 hidden md:block"></div>
            
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between mb-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-5/12 mb-6 md:mb-0">
                  <div className={`p-6 bg-white dark:bg-surface-800 rounded-2xl shadow-sm border border-surface-100 dark:border-surface-700 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="text-primary-600 dark:text-primary-400 font-bold text-xl mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-3">{item.title}</h3>
                    <p className="text-surface-600 dark:text-surface-300">{item.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-10 h-10 bg-primary-600 rounded-full border-4 border-white dark:border-surface-900 z-10 items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div className="w-full md:w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <SectionHeading title="State-of-the-Art Facility" />
              <p className="text-surface-600 dark:text-surface-300 text-lg mb-6 leading-relaxed">
                Located near Kamre Ashram in Ranchi, our manufacturing facility spans over 10,000 square feet, equipped with the latest industrial CNC routers, laser cutters, and 3D printing technology.
              </p>
              <p className="text-surface-600 dark:text-surface-300 text-lg mb-8 leading-relaxed">
                We maintain a pristine environment that ensures the highest quality finishes for our wood, MDF, acrylic, and HDHMR products. Our dedicated assembly area allows us to piece together large-scale architectural projects before they ever leave our doors.
              </p>
              <ul className="space-y-4">
                {['Multiple 8x4 Industrial CNC Routers', 'Dedicated Paint & Finish Booth', 'CAD/CAM Design Studio', 'Client Consultation Lounge'].map((feature, i) => (
                  <li key={i} className="flex items-center text-surface-700 dark:text-surface-200 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="grid grid-cols-2 gap-4">
                <img src="/images/portfolio/machine-install.jpg" alt="Facility 1" className="rounded-2xl h-64 w-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1565439390116-249cb2e0ce67?auto=format&fit=crop&q=80&w=800'; }} />
                <img src="/images/portfolio/training-batch.jpg" alt="Facility 2" className="rounded-2xl h-64 w-full object-cover mt-8" onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'; }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-surface-50 dark:bg-surface-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Meet the Team" centered />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-surface-800 rounded-2xl overflow-hidden shadow-sm border border-surface-100 dark:border-surface-700 text-center group"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-1">{member.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
