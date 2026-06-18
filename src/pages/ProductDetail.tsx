import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  
  // Find product by id from the flat products array
  useEffect(() => {
    const found = siteConfig.products.find(item => item.id === id) || null;
    setProduct(found);
  }, [id]);

  if (!product) {
    return (
      <div className="container-custom section-padding text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">Product Not Found</h2>
        <Link to="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  const defaultWhatsappMsg = `Hello AVIKA, I am interested in ${product.name} (SKU: ${product.sku}). Can you share more details?`;
  const whatsappUrl = `${siteConfig.company.socialLinks.whatsapp}?text=${encodeURIComponent(defaultWhatsappMsg)}`;

  return (
    <div className="page-top pb-16">
      <div className="container-custom">
        <Link to="/products" className="inline-flex items-center text-sm font-medium text-surface-500 hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400 mb-8 transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          Back to all products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-[4/3] rounded-2xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 overflow-hidden relative">
              <div className="absolute top-4 left-4 z-10 bg-primary-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide">
                {product.sku}
              </div>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&auto=format&fit=crop';
                }}
              />
            </div>
            {/* Thumbnails placeholder */}
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="aspect-square rounded-xl bg-surface-100 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 overflow-hidden cursor-pointer hover:border-primary-500 transition-colors opacity-60 hover:opacity-100">
                   <img 
                    src={product.image} 
                    alt={`Thumbnail ${i}`}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=200&auto=format&fit=crop';
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-primary-600 dark:text-primary-400 font-semibold uppercase tracking-wider text-sm">
              {product.category.replace('-', ' ')}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mt-2 mb-4 tracking-tight">
              {product.name}
            </h1>
            <p className="text-lg text-surface-600 dark:text-surface-300 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Specifications Grid */}
            <div className="bg-surface-50 dark:bg-surface-800/50 rounded-2xl p-6 border border-surface-200 dark:border-surface-700 mb-8">
              <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-4">Specifications</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {product.size && (
                  <div>
                    <dt className="text-sm font-medium text-surface-500 dark:text-surface-400">Dimensions</dt>
                    <dd className="text-base font-semibold text-surface-900 dark:text-white mt-1">{product.size}</dd>
                  </div>
                )}
                {product.ratio && (
                  <div>
                    <dt className="text-sm font-medium text-surface-500 dark:text-surface-400">Ratio</dt>
                    <dd className="text-base font-semibold text-surface-900 dark:text-white mt-1">{product.ratio}</dd>
                  </div>
                )}
                {product.materials && (
                  <div className="sm:col-span-2">
                    <dt className="text-sm font-medium text-surface-500 dark:text-surface-400">Available Materials</dt>
                    <dd className="flex flex-wrap gap-2 mt-2">
                      {product.materials.map((mat: string) => (
                        <span key={mat} className="px-3 py-1 bg-white dark:bg-surface-700 text-surface-800 dark:text-surface-200 text-xs font-bold rounded-lg border border-surface-200 dark:border-surface-600 shadow-sm">
                          {mat}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
                {/* Specifics for CNC machines */}
                {product.specs && Object.entries(product.specs).map(([key, val]) => (
                  <div key={key}>
                    <dt className="text-sm font-medium text-surface-500 dark:text-surface-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                    <dd className="text-base font-semibold text-surface-900 dark:text-white mt-1">{val as string}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Features List */}
            {product.features && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-surface-900 dark:text-white mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center mr-3">
                        <Check size={12} className="text-primary-600 dark:text-primary-400" />
                      </div>
                      <span className="text-surface-700 dark:text-surface-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#enquiry-form" className="flex-1">
                <Button size="lg" className="w-full justify-center">
                  Request Quote
                </Button>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" size="lg" className="w-full justify-center gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white dark:hover:text-white">
                  <MessageCircle size={18} />
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Enquiry Form Section */}
        <div id="enquiry-form" className="mt-24 pt-24 border-t border-surface-200 dark:border-surface-800">
          <div className="max-w-3xl mx-auto">
            <SectionHeading title={`Inquire about ${product.name}`} centered subtitle="Get a Quote" />
            
            <form className="bg-surface-50 dark:bg-surface-800/50 rounded-2xl p-8 border border-surface-200 dark:border-surface-700" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-white dark:bg-surface-900 border border-surface-300 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all dark:text-white" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 bg-white dark:bg-surface-900 border border-surface-300 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all dark:text-white" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-white dark:bg-surface-900 border border-surface-300 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all dark:text-white" placeholder="john@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">Quantity / Specific Requirements</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-white dark:bg-surface-900 border border-surface-300 dark:border-surface-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all dark:text-white" placeholder={`I'm interested in the ${product.name} (SKU: ${product.sku}). Please quote for...`}></textarea>
                </div>
              </div>
              <Button type="submit" size="lg" className="w-full justify-center gap-2">
                <Send size={18} />
                Send Inquiry
              </Button>
              <p className="text-center text-sm text-surface-500 mt-4">We usually respond within 24 hours.</p>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
