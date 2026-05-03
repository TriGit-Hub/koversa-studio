import { motion } from 'framer-motion'
import './Logo.css'

export default function Logo({ size = 36, animate = false }) {
  const id = `lg-${size}`

  return (
    <motion.div
      className="logo-wrap"
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        <defs>
          <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2997ff" />
            <stop offset="60%" stopColor="#7b61ff" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id={`${id}-glow`}>
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Base shape */}
        <rect width="36" height="36" rx="10" fill={`url(#${id}-grad)`} />

        {/* Shine overlay */}
        <rect width="36" height="18" rx="10" fill={`url(#${id}-shine)`} />
        <rect x="0" y="8" width="36" height="10" fill={`url(#${id}-shine)`} />

        {/* K mark — geometric paths */}
        <g filter={`url(#${id}-glow)`}>
          {/* Vertical bar */}
          <rect x="10" y="9" width="3" height="18" rx="1.5" fill="white" />
          {/* Upper arm */}
          <path
            d="M12.5 18L22 9.5"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Lower arm */}
          <path
            d="M12.5 18L22 26.5"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Corner accent dot */}
        <circle cx="28" cy="8" r="2.5" fill="rgba(255,255,255,0.6)" />
      </svg>
    </motion.div>
  )
}
