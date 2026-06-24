import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Maximize2, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

import PageHero from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import EndlessImageSlider from '../components/ui/EndlessImageSlider';

// Mock design gallery data
const designGallery = [
  { id: 1, title: 'Geometric Fusion Jali', category: 'jali', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Lotus Pattern Panel', category: 'temple-jali', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Ocean Wave Parametric', category: 'parametric', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Classic Floral Carving', category: 'carved-panels', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Modern Abstract Jali', category: 'jali', image: 'https://images.unsplash.com/photo-1600585154526-990dced4e56d?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Traditional Arch Jali', category: 'temple-jali', image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800' },
  { id: 7, title: 'Topographic Wall Art', category: 'parametric', image: 'https://images.unsplash.com/photo-1600122045610-d8ab1fbdc2ec?auto=format&fit=crop&q=80&w=800' },
  { id: 8, title: 'Custom Engraved Signage', category: 'engraving', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd0b?auto=format&fit=crop&q=80&w=800' },
];

export default function DesignServices() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredDesigns = activeFilter === 'all' 
    ? designGallery 
    : designGallery.filter(design => design.category === activeFilter);

  const renderDesignCard = (design: typeof designGallery[0]) => (
    <div
      key={design.id}
      className="group relative bg-white dark:bg-surface-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-surface-100 dark:border-surface-700 aspect-square w-[280px] h-[280px] sm:w-[320px] sm:h-[320px]"
    >
      <img 
        src={design.image} 
        alt={design.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'; 
        }}
      />
      
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface-900/90 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <h3 className="text-white font-bold text-lg mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          {design.title}
        </h3>
        <p className="text-primary-300 text-sm mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
          {siteConfig.designCategories.find(c => c.id === design.category)?.label}
        </p>
        
        <div className="flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
            onClick={() => setSelectedImage(design.image)}
          >
            <Maximize2 className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button 
            size="sm" 
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white border-0"
          >
            <Download className="w-4 h-4 mr-2" />
            Request
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-20 bg-surface-50 dark:bg-surface-900 min-h-screen">
      <PageHero 
        title="Design Gallery"
        description="Explore our extensive library of CNC-ready designs. From traditional jali patterns to modern parametric art, we have thousands of designs ready to be crafted for your space."
        backgroundImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700 border border-surface-200 dark:border-surface-700'
            }`}
          >
            All Designs
          </button>
          {siteConfig.designCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === category.id
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700 border border-surface-200 dark:border-surface-700'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Section */}
        {filteredDesigns.length > 0 ? (
          <motion.div layout className="w-full">
            {activeFilter === 'all' && filteredDesigns.length >= 4 ? (
              // Two rows for "All Designs" to show off the endless slide effect
              <div className="flex flex-col gap-4">
                <EndlessImageSlider 
                  items={filteredDesigns.slice(0, Math.ceil(filteredDesigns.length / 2))} 
                  direction="left"
                  speed={25}
                  renderItem={(design) => renderDesignCard(design)} 
                />
                <EndlessImageSlider 
                  items={filteredDesigns.slice(Math.ceil(filteredDesigns.length / 2))} 
                  direction="right"
                  speed={25}
                  renderItem={(design) => renderDesignCard(design)} 
                />
              </div>
            ) : (
              // Single row for categories
              <EndlessImageSlider 
                items={filteredDesigns} 
                direction="left"
                speed={20}
                renderItem={(design) => renderDesignCard(design)} 
              />
            )}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-surface-500 dark:text-surface-400 text-lg">No designs found in this category yet.</p>
            <Button 
              variant="outline" 
              className="mt-6"
              onClick={() => setActiveFilter('all')}
            >
              View All Designs
            </Button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/95 backdrop-blur-sm"
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-surface-300 transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
