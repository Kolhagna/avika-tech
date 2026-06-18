import { useMemo } from 'react';

interface GearLogoProps {
  size?: number;
}

export default function GearLogo({ size = 44 }: GearLogoProps) {
  // Generate gear teeth polygon points
  const gearPoints = useMemo(() => {
    const teeth = 12;
    const outerR = 48;
    const innerR = 39;
    const cx = 50, cy = 50;

    const points: string[] = [];
    for (let i = 0; i < teeth * 4; i++) {
      const angle = (i / (teeth * 4)) * Math.PI * 2 - Math.PI / 2;
      const section = i % 4;
      let r: number;
      // Creates flat-topped gear teeth: valley → rise → top → top → fall → valley
      if (section === 0 || section === 3) {
        r = innerR;
      } else {
        r = outerR;
      }
      points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
    }
    return points.join(' ');
  }, []);

  return (
    <div
      className="gear-logo-wrapper"
      style={{ width: size, height: size }}
    >
      {/* Outer rotating gear */}
      <svg
        viewBox="0 0 100 100"
        className="gear-svg gear-rotate"
      >
        <defs>
          <linearGradient id="gearGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="30%" stopColor="#64748b" />
            <stop offset="60%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <polygon
          points={gearPoints}
          fill="url(#gearGrad1)"
          stroke="#78859b"
          strokeWidth="0.6"
        />
        {/* Inner cutout circle to frame the logo */}
        <circle cx="50" cy="50" r="30" fill="transparent" />
      </svg>

      {/* Second smaller gear rotating opposite */}
      <svg
        viewBox="0 0 100 100"
        className="gear-svg gear-rotate-reverse"
        style={{ opacity: 0.15 }}
      >
        <circle
          cx="50" cy="50" r="52"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
      </svg>

      {/* Logo image - untouched */}
      <img
        src="/images/logo.png"
        alt="AVIKA"
        className="gear-logo-img"
        draggable={false}
      />
    </div>
  );
}
