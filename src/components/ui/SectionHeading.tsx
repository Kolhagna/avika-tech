import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  hideLine?: boolean;
  className?: string;
}

export default function SectionHeading({ title, subtitle, centered = false, hideLine = false, className = 'mb-12 md:mb-16' }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`${className} flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'}`}
    >
      {subtitle && (
        <span className="inline-block text-primary-600 dark:text-primary-400 font-semibold tracking-wider uppercase text-sm mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white tracking-tight">
        {title}
      </h2>
      {!hideLine && (
        <div className="h-1 w-20 bg-primary-500 mt-6 rounded-full" />
      )}
    </motion.div>
  );
}
