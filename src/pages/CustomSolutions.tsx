import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Settings, Factory, CheckCircle, Truck, Headphones, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

const iconMap: Record<string, any> = {
  MessageSquare,
  PenTool,
  Settings,
  Factory,
  CheckCircle,
  Truck,
  Headphones
};

export default function CustomSolutions() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    details: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your request! Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', projectType: '', details: '' });
  };

  return (
    <div className="page-top pb-20 bg-surface-50 dark:bg-surface-900 min-h-screen">
      {/* Hero */}
      <section className="bg-primary-600 dark:bg-primary-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Bespoke Custom Solutions
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed mb-8">
              From concept to installation, we bring your unique designs to life with precision CNC manufacturing and expert craftsmanship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Process" subtitle="How we work" centered />
          
          <div className="max-w-5xl mx-auto mt-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-100 dark:bg-surface-800 hidden lg:block -translate-y-1/2 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative">
              {siteConfig.customProcess.map((step, idx) => {
                const Icon = iconMap[step.icon] || Settings;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative flex flex-col items-center text-center group"
                  >
                    <div className="w-16 h-16 bg-white dark:bg-surface-900 rounded-2xl shadow-md border border-surface-100 dark:border-surface-800 flex items-center justify-center z-10 mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm border-4 border-white dark:border-gray-950">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-3">{step.title}</h3>
                    <p className="text-surface-600 dark:text-surface-400 text-sm leading-relaxed px-2">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-24 bg-surface-50 dark:bg-surface-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white dark:bg-surface-800 rounded-3xl shadow-xl overflow-hidden border border-surface-100 dark:border-surface-700">
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div className="md:col-span-2 bg-primary-600 dark:bg-primary-900 p-10 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Request a Consultation</h3>
                  <p className="text-primary-100 mb-8 leading-relaxed text-sm">
                    Fill out the form with your project details, and our engineering team will get back to you within 24 hours to discuss how we can help.
                  </p>
                </div>
                
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center">
                    <Headphones className="w-5 h-5 text-blue-200 mr-4" />
                    <div>
                      <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Call Us</p>
                      <p className="font-medium">{siteConfig.company.phone[0]}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="w-5 h-5 text-blue-200 mr-4" />
                    <div>
                      <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Email Us</p>
                      <p className="font-medium">{siteConfig.company.email}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-3 p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Your Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none" 
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none" 
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none" 
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Project Type</label>
                      <select 
                        required
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none appearance-none"
                      >
                        <option value="" disabled>Select a type...</option>
                        <option value="commercial">Commercial Interior</option>
                        <option value="residential">Residential Setup</option>
                        <option value="machine-installation">Machine Installation</option>
                        <option value="bulk-order">Bulk Order Production</option>
                        <option value="other">Other Custom Project</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Project Details</label>
                    <textarea 
                      required
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none resize-none" 
                      placeholder="Tell us about your requirements, dimensions, materials, and timeline..."
                    ></textarea>
                  </div>

                  <Button type="submit" size="lg" className="w-full text-lg group">
                    Submit Request
                    <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
