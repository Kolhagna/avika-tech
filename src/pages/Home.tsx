import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ChevronLeft, Grid3X3, Layers, Home as HomeIcon, Landmark, Palette, Cog } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { useCountUp } from '../hooks/useCountUp';

const iconMap: Record<string, any> = {
  Grid3X3, Layers, Home: HomeIcon, Landmark, Palette, Cog,
};

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 2000);
  return (
    <div ref={ref} className="text-center py-2 px-4">
      <div className="text-2xl md:text-3xl font-extrabold text-primary-600 dark:text-primary-400 mb-0.5 tabular-nums">
        {count}{suffix}
      </div>
      <div className="text-xs font-medium text-surface-500 dark:text-surface-400">
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = window.innerWidth > 1024 ? current.clientWidth / 2 : current.clientWidth;
      current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const featuredProducts = siteConfig.products.slice(0, 8);

  return (
    <div className="w-full">
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-surface-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-surface-950/95 via-surface-950/70 to-surface-950/40 z-10" />
          <img
            src="/images/hero-bg.png"
            alt="CNC Manufacturing"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container-custom relative z-20 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-primary-400 text-sm font-semibold tracking-widest uppercase mb-4">
              CNC Manufacturing & Design
            </span>
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight"
              style={{ marginBottom: '12px', lineHeight: '1.1' }}
            >
              {siteConfig.company.tagline}
            </h1>
            <p 
              className="text-base md:text-lg text-surface-300 max-w-xl"
              style={{ marginBottom: '32px', marginTop: '0', lineHeight: '1.3' }}
            >
              {siteConfig.company.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/products">
                <Button size="lg" className="w-full sm:w-auto gap-2" style={{ paddingLeft: '3rem', paddingRight: '3rem' }}>
                  Explore Products <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10" style={{ paddingLeft: '3rem', paddingRight: '3rem' }}>
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section className="bg-white dark:bg-surface-900 border-b border-surface-100 dark:border-surface-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-surface-100 dark:divide-surface-800">
            {siteConfig.stats.map((stat, idx) => (
              <StatCounter key={idx} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────────────────── */}
      <section className="section-padding bg-surface-50 dark:bg-surface-900">
        <div className="container-custom">
          <div style={{ marginBottom: '3.5rem', transform: 'translateY(-1.5rem)' }}>
            <SectionHeading title="Our Services" subtitle="WHAT WE DO" centered hideLine className="mb-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.map((service, index) => {
              const Icon = iconMap[service.icon] || Grid3X3;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-white dark:bg-surface-800 rounded-xl hover:shadow-lg dark:hover:shadow-black/20 transition-all group"
                  style={{
                    padding: '1.5rem',
                    border: '1px solid #f0f0f0',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
                  }}
                >
                  <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link to="/products" className="inline-flex items-center text-sm text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                    Learn more <ChevronRight size={14} className="ml-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section className="section-padding bg-white dark:bg-surface-900">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div style={{ transform: 'translateY(-1.5rem)' }}>
              <SectionHeading title="Featured Products" subtitle="TOP QUALITY" hideLine />
            </div>
            <Link to="/products" className="hidden sm:flex items-center text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline mb-12">
              View all <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>

          <div className="relative group -mx-4 px-4 sm:mx-0 sm:px-0">
            {/* Left Arrow */}
            <button 
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 p-3 rounded-full bg-white dark:bg-surface-800 shadow-lg border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-50 dark:hover:bg-surface-700 hidden sm:flex"
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Scroll Container */}
            <div 
              ref={scrollRef}
              className="flex overflow-x-auto gap-6 snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex-shrink-0 snap-start"
                >
                  <Link
                    to={`/products/${product.id}`}
                    className="block h-full bg-surface-50 dark:bg-surface-800 rounded-xl overflow-hidden border border-surface-100 dark:border-surface-700 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20 transition-all group"
                  >
                    <div className="relative aspect-[4/5] p-6 flex items-center justify-center overflow-hidden bg-surface-100 dark:bg-surface-700">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                    <div style={{ padding: '20px 24px' }}>
                      <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
                        {product.category.replace(/-/g, ' ')}
                      </span>
                      <h3 className="text-base font-bold text-surface-900 dark:text-white mt-1 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-sm text-surface-500 dark:text-surface-400 line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Right Arrow */}
            <button 
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 sm:translate-x-4 z-10 p-3 rounded-full bg-white dark:bg-surface-800 shadow-lg border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-50 dark:hover:bg-surface-700 hidden sm:flex"
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/products">
              <Button variant="outline" className="w-full">View all products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section 
        className="bg-primary-600 dark:bg-primary-900 flex justify-center items-center"
        style={{ padding: '34px 0' }}
      >
        <div className="container-custom flex flex-col justify-center items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center w-full"
          >
            <h2 
              className="text-3xl md:text-4xl font-extrabold text-white"
              style={{ marginBottom: '4px', lineHeight: '1.1' }}
            >
              Ready to Transform Your Space?
            </h2>
            <p 
              className="text-lg text-primary-100"
              style={{ marginBottom: '24px', marginTop: '4px', lineHeight: '1.3' }}
            >
              Get in touch with our experts to discuss your next CNC project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-white text-primary-700 hover:bg-surface-100 dark:bg-white dark:text-primary-900 dark:hover:bg-surface-100 font-bold"
                  style={{ paddingLeft: '48px', paddingRight: '48px' }}
                >
                  Get a Quote
                </Button>
              </Link>
              <Link to="/custom-solutions">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 dark:text-white dark:border-white/30 dark:hover:bg-white/10"
                  style={{ paddingLeft: '48px', paddingRight: '48px' }}
                >
                  Custom Solutions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
