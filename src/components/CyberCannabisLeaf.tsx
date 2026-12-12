import { SVGProps } from 'react';

interface CyberCannabisLeafProps extends SVGProps<SVGSVGElement> {
  glowColor?: string;
}

/**
 * 賽博霓虹幾何七葉草圖騰（純向量視覺裝飾）
 */
export function CyberCannabisLeaf({
  glowColor = 'rgba(34, 255, 136, 0.45)',
  className = 'h-6 w-6',
  style,
  ...props
}: CyberCannabisLeafProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        filter: `drop-shadow(0 0 8px ${glowColor})`,
        ...style,
      }}
      {...props}
    >
      {/* Center tall leaflet */}
      <path
        d="M50 8 C54 24, 55 40, 50 64 C45 40, 46 24, 50 8 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* Upper-left & upper-right leaflets */}
      <path
        d="M25 22 C35 32, 43 44, 48 64 C37 51, 29 38, 25 22 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path
        d="M75 22 C65 32, 57 44, 52 64 C63 51, 71 38, 75 22 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.15"
      />
      {/* Mid-left & mid-right leaflets */}
      <path
        d="M12 46 C26 48, 39 54, 47 65 C34 61, 22 55, 12 46 Z"
        stroke="currentColor"
        strokeWidth="2.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M88 46 C74 48, 61 54, 53 65 C66 61, 78 55, 88 46 Z"
        stroke="currentColor"
        strokeWidth="2.1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Lower-left & lower-right small leaflets */}
      <path
        d="M22 68 C31 66, 40 66, 47 68 C39 73, 30 74, 22 68 Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M78 68 C69 66, 60 66, 53 68 C61 73, 70 74, 78 68 Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      {/* Stem & cyber circuit node */}
      <path d="M50 64 L50 90" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="50" cy="65" r="3" fill="currentColor" />
    </svg>
  );
}
