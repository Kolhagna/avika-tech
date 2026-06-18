import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Filter, X, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Button } from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'partition-panels', label: 'Partition Panels' },
  { id: 'home-temples', label: 'Home Temples' },
  { id: 'parametric-carvings', label: 'Parametric & Carvings' },
  { id: 'cnc-machines', label: 'CNC Machines' },
];

export default function Products() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryFromUrl = queryParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(categoryFromUrl || 'all');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return siteConfig.products;
    return siteConfig.products.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="page-top pb-20 bg-surface-50 dark:bg-surface-900 min-h-screen">
      {/* Header */}
      <div className="bg-white dark:bg-gray-950 border-b border-surface-200 dark:border-surface-800 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Products" subtitle="Explore our range" />
          <p className="text-lg text-surface-600 dark:text-surface-300 max-w-3xl">
            Browse through our extensive collection of premium CNC-crafted products and industrial machinery. Filter by category to find exactly what you're looking for.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filters Toggle */}
          <div className="lg:hidden">
            <Button 
              variant="outline" 
              className="w-full flex items-center justify-between"
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            >
              <span className="flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter Products
              </span>
              {isMobileFiltersOpen ? <X className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
          </div>

          {/* Sidebar / Filters */}
          <AnimatePresence>
            {(isMobileFiltersOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:w-1/4 lg:flex-shrink-0 lg:block overflow-hidden lg:overflow-visible"
              >
                <div className="bg-white dark:bg-surface-800 rounded-2xl p-6 border border-surface-100 dark:border-surface-700 sticky top-28 shadow-sm">
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-6 border-b border-surface-100 dark:border-surface-700 pb-4">Categories</h3>
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.id}>
                        <button
                          onClick={() => {
                            setActiveCategory(category.id);
                            setIsMobileFiltersOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                            activeCategory === category.id
                              ? 'bg-blue-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                              : 'text-surface-600 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700/50'
                          }`}
                        >
                          {category.label}
                          <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                            activeCategory === category.id ? 'opacity-100 translate-x-1' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                          }`} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="lg:w-3/4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-surface-900 dark:text-white">
                {categories.find(c => c.id === activeCategory)?.label || 'All Products'}
              </h2>
              <span className="text-surface-500 dark:text-surface-400 font-medium">
                {filteredProducts.length} Results
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white dark:bg-surface-800 rounded-2xl p-12 text-center border border-surface-100 dark:border-surface-700">
                <p className="text-surface-500 dark:text-surface-400 text-lg">No products found in this category.</p>
                <Button 
                  variant="outline" 
                  className="mt-6"
                  onClick={() => setActiveCategory('all')}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      key={product.id}
                      className="bg-white dark:bg-surface-800 rounded-2xl overflow-hidden border border-surface-100 dark:border-surface-700 hover:shadow-xl transition-all group flex flex-col h-full"
                    >
                      <div className="relative h-56 bg-surface-100 dark:bg-surface-700 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=800'; 
                          }}
                        />
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-surface-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-surface-800 dark:text-surface-200 uppercase tracking-wider shadow-sm">
                          {product.sku}
                        </div>
                      </div>
                      
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-2 line-clamp-1">{product.name}</h3>
                        <p className="text-surface-600 dark:text-surface-400 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
                        
                        {product.materials && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {product.materials.slice(0, 3).map((mat, i) => (
                              <span key={i} className="bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 text-xs px-2 py-1 rounded-md font-medium">
                                {mat}
                              </span>
                            ))}
                            {product.materials.length > 3 && (
                              <span className="bg-surface-100 dark:bg-surface-700 text-surface-600 dark:text-surface-300 text-xs px-2 py-1 rounded-md font-medium">
                                +{product.materials.length - 3}
                              </span>
                            )}
                          </div>
                        )}

                        <Button className="w-full mt-auto" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
