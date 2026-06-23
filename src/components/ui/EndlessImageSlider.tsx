import type { ReactNode } from 'react';

interface EndlessImageSliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
}

export default function EndlessImageSlider<T>({ 
  items, 
  renderItem, 
  speed = 20, 
  direction = 'left',
  className = ""
}: EndlessImageSliderProps<T>) {
  // Duplicate items exactly once so 50% translation represents exactly 1 set of items
  const duplicatedItems = [...items, ...items];

  // Calculate duration based on the number of original items to maintain consistent speed
  const calculatedDuration = Math.max(speed * (items.length / 4), 10);

  return (
    <div className={`relative w-full overflow-hidden flex flex-col py-2 ${className}`}>
      {/* Fade Overlays */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-surface-50 dark:from-surface-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-surface-50 dark:from-surface-900 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-full">
        <div
          className={`flex gap-6 whitespace-nowrap px-3 will-change-transform hover:[animation-play-state:paused] ${
            direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
          }`}
          style={{ '--marquee-duration': `${calculatedDuration}s` } as React.CSSProperties}
        >
          {duplicatedItems.map((item, idx) => (
            <div key={idx} className="flex-shrink-0">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
