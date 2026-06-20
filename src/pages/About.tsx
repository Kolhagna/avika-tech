import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';
import PageHero from '../components/ui/PageHero';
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

const facilityImages = [
  { url: "/images/cnc-machines.png", alt: "State of the art CNC machines" },
  { url: "/images/parametric-carvings.png", alt: "Precision carvings being produced" },
  { url: "/images/training.png", alt: "CNC Training Center" }
];

export default function About() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % facilityImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const globalContainerStyle = {
    maxWidth: '1400px',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: '24px',
    paddingRight: '24px'
  };

  const sectionStyle = {
    paddingTop: '60px',
    paddingBottom: '60px'
  };

  const headingContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center' as const,
    marginBottom: '32px'
  };

  return (
    <div className="bg-white dark:bg-gray-950">
      <PageHero 
        title="Our Story" 
        description={siteConfig.company.description}
        backgroundImage="/images/cnc-machines.png"
      />

      {/* Core Values Section */}
      <section className="bg-white dark:bg-gray-950 relative z-10" style={sectionStyle}>
        <div style={globalContainerStyle}>
          <div style={headingContainerStyle}>
            <SectionHeading title="Our Core Values" centered hideLine className="!mb-0" />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', alignItems: 'stretch' }}>
            {values.map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 md:p-5 bg-surface-50 dark:bg-surface-900 rounded-2xl border border-surface-100 dark:border-surface-800 flex flex-col items-center h-full hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-4 shrink-0">
                  <value.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-surface-600 dark:text-surface-400 flex-grow text-base leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="bg-surface-50 dark:bg-surface-900/50 relative z-10" style={sectionStyle}>
        <div style={globalContainerStyle}>
          <div style={headingContainerStyle}>
            <SectionHeading title="Our Journey" centered hideLine className="!mb-0" />
          </div>
          
          <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
            {/* Center line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-400 via-primary-600 to-primary-400 dark:from-primary-600 dark:via-primary-400 dark:to-primary-600 hidden md:block" />
            
            {timeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col md:flex-row items-center justify-center relative w-full"
                  style={{ marginBottom: idx === timeline.length - 1 ? 0 : '40px' }}
                >
                  {/* Left Side Container */}
                  <div className="hidden md:flex w-1/2 justify-end pr-[60px]">
                    {isEven && (
                      <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{ maxWidth: '420px', width: '100%' }} 
                        className="p-6 bg-white dark:bg-surface-800 rounded-2xl shadow-sm border border-surface-100 dark:border-surface-700 text-center hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 hover:-translate-y-1 transition-all duration-300"
                      >
                        <span className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2 block">{item.year}</span>
                        <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{item.title}</h3>
                        <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Mobile Card Container */}
                  <div className="md:hidden w-full mb-6">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="p-6 bg-white dark:bg-surface-800 rounded-2xl shadow-sm border border-surface-100 dark:border-surface-700 text-center hover:shadow-xl transition-all duration-300"
                    >
                      <span className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2 block">{item.year}</span>
                      <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed">{item.description}</p>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                    className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary-600 rounded-full border-2 border-white dark:border-surface-900 z-10 items-center justify-center shadow-lg shadow-primary-500/30"
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </motion.div>

                  {/* Right Side Container */}
                  <div className="hidden md:flex w-1/2 justify-start pl-[60px]">
                    {!isEven && (
                      <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{ maxWidth: '420px', width: '100%' }} 
                        className="p-6 bg-white dark:bg-surface-800 rounded-2xl shadow-sm border border-surface-100 dark:border-surface-700 text-center hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 hover:-translate-y-1 transition-all duration-300"
                      >
                        <span className="text-primary-600 dark:text-primary-400 font-bold text-lg mb-2 block">{item.year}</span>
                        <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{item.title}</h3>
                        <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="bg-white dark:bg-gray-950" style={sectionStyle}>
        <div style={globalContainerStyle}>
          <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <SectionHeading title="State-of-the-Art Facility" hideLine className="!mb-0" />
              <div style={{ marginTop: '24px' }}>
                <p className="text-surface-600 dark:text-surface-300 text-lg leading-relaxed" style={{ marginBottom: '16px' }}>
                  Located near Kamre Ashram in Ranchi, our manufacturing facility spans over 10,000 square feet, equipped with the latest industrial CNC routers, laser cutters, and 3D printing technology.
                </p>
                <p className="text-surface-600 dark:text-surface-300 text-lg leading-relaxed" style={{ marginBottom: '32px' }}>
                  We maintain a pristine environment that ensures the highest quality finishes for our wood, MDF, acrylic, and HDHMR products. Our dedicated assembly area allows us to piece together large-scale architectural projects before they ever leave our doors.
                </p>
                <ul className="space-y-4">
                  {['Multiple 8x4 Industrial CNC Routers', 'Dedicated Paint & Finish Booth', 'CAD/CAM Design Studio', 'Client Consultation Lounge'].map((feature, i) => (
                    <li key={i} className="flex items-center text-surface-700 dark:text-surface-200 font-medium text-lg">
                      <CheckCircle2 className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-4 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 w-full relative min-h-[400px] lg:min-h-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  src={facilityImages[currentImageIndex].url}
                  alt={facilityImages[currentImageIndex].alt}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Pagination Dots */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                {facilityImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentImageIndex ? 'bg-primary-500 w-8' : 'bg-white/60 hover:bg-white/90'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-surface-50 dark:bg-surface-900/50" style={sectionStyle}>
        <div style={globalContainerStyle}>
          <div style={headingContainerStyle}>
            <SectionHeading title="Meet the Team" centered hideLine className="!mb-0" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-surface-800 rounded-2xl overflow-hidden shadow-sm border border-surface-100 dark:border-surface-700 text-center group flex flex-col h-full"
              >
                <div className="h-64 overflow-hidden shrink-0">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">{member.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium text-lg">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
