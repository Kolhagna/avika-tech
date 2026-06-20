import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  description?: string;
  backgroundImage?: string;
  children?: React.ReactNode;
}

export default function PageHero({ title, description, backgroundImage, children }: PageHeroProps) {
  return (
    <section 
      className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] pt-[160px] pb-[80px] md:pt-[200px] md:pb-[120px] overflow-hidden border-b border-surface-200 dark:border-surface-800"
    >
      {/* Background Image Layer */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Dark Overlay for readability */}
      <div className={`absolute inset-0 ${backgroundImage ? 'bg-black/60' : 'bg-surface-50 dark:bg-surface-900'}`} />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center max-w-[1400px] mx-auto px-[24px]">
        <div className="flex flex-col items-center justify-center text-center" style={{ marginBottom: '24px' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-4xl md:text-5xl lg:text-6xl font-bold ${backgroundImage ? 'text-white' : 'text-surface-900 dark:text-white'}`}
          >
            {title}
          </motion.h1>
        </div>

        {description && (
          <div className="max-w-[1100px] mx-auto text-center px-4" style={{ paddingTop: '24px' }}>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={`text-lg md:text-xl leading-relaxed ${backgroundImage ? 'text-white/80' : 'text-surface-600 dark:text-surface-300'}`}
            >
              {description}
            </motion.p>
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
