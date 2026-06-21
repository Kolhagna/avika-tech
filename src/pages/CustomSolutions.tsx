import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Settings, Factory, CheckCircle, Truck, Headphones, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';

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
    <div className="page-top bg-surface-50 dark:bg-surface-900 min-h-screen">
      {/* ── Hero Section ─────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-primary-600 dark:bg-primary-900"
        style={{ paddingTop: '80px', paddingBottom: '80px' }}
      >
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.06]" />

        <div className="relative z-10 flex flex-col items-center justify-center text-center"
          style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
              style={{ maxWidth: '700px', lineHeight: 1.15 }}
            >
              Bespoke Custom Solutions
            </h1>
            <p
              className="text-lg md:text-xl text-primary-100 leading-relaxed"
              style={{ maxWidth: '800px', marginTop: '24px' }}
            >
              From concept to installation, we bring your unique designs to life with precision CNC manufacturing and expert craftsmanship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Our Process Section ───────────────────────────────── */}
      <section
        className="bg-white dark:bg-gray-950"
        style={{ paddingTop: '100px', paddingBottom: '80px' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
            style={{ marginBottom: '60px' }}
          >
            <span className="inline-block text-primary-600 dark:text-primary-400 font-semibold tracking-wider uppercase text-sm"
              style={{ marginBottom: '16px' }}
            >
              How We Work
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white tracking-tight">
              Our Process
            </h2>
            <div className="h-1 w-20 bg-primary-500 rounded-full" style={{ marginTop: '24px' }} />
          </motion.div>

          {/* Process cards grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            style={{ gap: '40px', rowGap: '48px' }}
          >
            {siteConfig.customProcess.map((step, idx) => {
              const Icon = iconMap[step.icon] || Settings;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="relative flex flex-col items-center text-center group"
                  style={{ minHeight: '220px' }}
                >
                  {/* Step number — centered above the icon */}
                  <div
                    className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg"
                    style={{ marginBottom: '12px' }}
                  >
                    {step.step}
                  </div>

                  {/* Icon box */}
                  <div
                    className="w-16 h-16 bg-white dark:bg-surface-900 rounded-2xl shadow-md border border-surface-100 dark:border-surface-800 flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300"
                    style={{ marginBottom: '20px' }}
                  >
                    <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg font-bold text-surface-900 dark:text-white"
                    style={{ marginBottom: '10px' }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-surface-600 dark:text-surface-400 text-sm leading-relaxed"
                    style={{ maxWidth: '240px' }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Consultation Form Section ─────────────────────────── */}
      <section
        className="bg-surface-50 dark:bg-surface-900/50"
        style={{ paddingTop: '120px', paddingBottom: '100px' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="bg-white dark:bg-surface-800 rounded-3xl shadow-xl overflow-hidden border border-surface-100 dark:border-surface-700">
            <div
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Left column — Info */}
              <div
                className="bg-primary-600 dark:bg-primary-900 text-white relative overflow-hidden flex flex-col justify-between"
                style={{ padding: '48px' }}
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.06]" />
                <div className="relative z-10">
                  <h3
                    className="text-2xl md:text-3xl font-bold"
                    style={{ marginBottom: '16px' }}
                  >
                    Request a Consultation
                  </h3>
                  <p
                    className="text-primary-100 leading-relaxed text-base"
                    style={{ marginBottom: '40px', maxWidth: '400px' }}
                  >
                    Fill out the form with your project details, and our engineering team will get back to you within 24 hours to discuss how we can help.
                  </p>
                </div>

                <div className="relative z-10" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div className="flex items-center" style={{ gap: '16px' }}>
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Headphones className="w-5 h-5 text-blue-200" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold" style={{ marginBottom: '4px' }}>Call Us</p>
                      <p className="font-medium text-sm">{siteConfig.company.phone[0]}</p>
                    </div>
                  </div>
                  <div className="flex items-center" style={{ gap: '16px' }}>
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-blue-200" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold" style={{ marginBottom: '4px' }}>Email Us</p>
                      <p className="font-medium text-sm">{siteConfig.company.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column — Form */}
              <div style={{ padding: '48px' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '22px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Your Name</label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none"
                        style={{ padding: '12px 16px', fontSize: '14px' }}
                        placeholder="John Doe"
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Phone Number</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none"
                        style={{ padding: '12px 16px', fontSize: '14px' }}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '22px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Email Address</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none"
                        style={{ padding: '12px 16px', fontSize: '14px' }}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Project Type</label>
                      <select
                        required
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none appearance-none"
                        style={{ padding: '12px 16px', fontSize: '14px' }}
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

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label className="text-sm font-medium text-surface-700 dark:text-surface-300">Project Details</label>
                    <textarea
                      required
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      rows={4}
                      className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors outline-none resize-none"
                      style={{ padding: '12px 16px', fontSize: '14px' }}
                      placeholder="Tell us about your requirements, dimensions, materials, and timeline..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full text-lg group" style={{ marginTop: '8px' }}>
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
