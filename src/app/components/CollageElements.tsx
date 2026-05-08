import { motion } from "motion/react";

export function Circle({ className = "", color = "#d4886f", size = 100, blur = false }: { className?: string; color?: string; size?: number; blur?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: blur ? 0.15 : 0.25, scale: 1 }}
      transition={{ duration: 1 }}
      className={`absolute rounded-full ${className}`}
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        filter: blur ? 'blur(40px)' : 'none',
      }}
    />
  );
}

export function Rectangle({ className = "", color = "#9ca986", width = 200, height = 100, rotate = 0 }: { className?: string; color?: string; width?: number; height?: number; rotate?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: rotate - 10 }}
      animate={{ opacity: 0.2, rotate }}
      transition={{ duration: 1.2 }}
      className={`absolute ${className}`}
      style={{
        backgroundColor: color,
        width,
        height,
      }}
    />
  );
}

export function HalfCircle({ className = "", color = "#c8d5b9", size = 150, flip = false }: { className?: string; color?: string; size?: number; flip?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.3, scale: 1 }}
      transition={{ duration: 1 }}
      className={`absolute overflow-hidden ${className}`}
      style={{
        width: size,
        height: size / 2,
        transform: flip ? 'rotate(180deg)' : 'none',
      }}
    >
      <div
        className="w-full h-full rounded-t-full"
        style={{ backgroundColor: color, height: size }}
      />
    </motion.div>
  );
}

export function WavyLine({ className = "", color = "#8b5a5a" }: { className?: string; color?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0, pathLength: 0 }}
      animate={{ opacity: 0.4, pathLength: 1 }}
      transition={{ duration: 2 }}
      className={`absolute ${className}`}
      width="200"
      height="100"
      viewBox="0 0 200 100"
      fill="none"
    >
      <motion.path
        d="M0,50 Q50,20 100,50 T200,50"
        stroke={color}
        strokeWidth="3"
        fill="none"
      />
    </motion.svg>
  );
}

export function DottedLine({ className = "", color = "#d4886f" }: { className?: string; color?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 0.5, scaleX: 1 }}
      transition={{ duration: 1.5 }}
      className={`absolute ${className}`}
      style={{
        width: '150px',
        height: '2px',
        backgroundImage: `repeating-linear-gradient(90deg, ${color} 0, ${color} 10px, transparent 10px, transparent 20px)`,
      }}
    />
  );
}

export function Scribble({ className = "", color = "#9ca986" }: { className?: string; color?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.3 }}
      transition={{ duration: 1 }}
      className={`absolute ${className}`}
      width="120"
      height="80"
      viewBox="0 0 120 80"
      fill="none"
    >
      <path
        d="M10,40 Q30,10 50,40 T90,40 Q100,50 110,40"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M15,45 Q35,15 55,45 T95,45"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function Star({ className = "", color = "#d4886f", size = 60 }: { className?: string; color?: string; size?: number }) {
  return (
    <motion.svg
      initial={{ opacity: 0, rotate: -45 }}
      animate={{ opacity: 0.25, rotate: 0 }}
      transition={{ duration: 1.2 }}
      className={`absolute ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill={color}
    >
      <polygon points="50,5 61,38 96,38 68,59 79,92 50,71 21,92 32,59 4,38 39,38" />
    </motion.svg>
  );
}

export function TornPaper({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 0.1, y: 0 }}
      transition={{ duration: 1 }}
      className={`absolute ${className}`}
      width="300"
      height="40"
      viewBox="0 0 300 40"
      fill="#1a1a1a"
    >
      <path d="M0,0 L5,8 L10,3 L15,10 L20,5 L25,12 L30,4 L35,9 L40,6 L45,11 L50,7 L55,13 L60,8 L65,14 L70,9 L75,15 L80,10 L85,16 L90,11 L95,17 L100,12 L105,18 L110,13 L115,19 L120,14 L125,20 L130,15 L135,21 L140,16 L145,22 L150,17 L155,23 L160,18 L165,24 L170,19 L175,25 L180,20 L185,26 L190,21 L195,27 L200,22 L205,28 L210,23 L215,29 L220,24 L225,30 L230,25 L235,31 L240,26 L245,32 L250,27 L255,33 L260,28 L265,34 L270,29 L275,35 L280,30 L285,36 L290,31 L295,37 L300,32 L300,40 L0,40 Z" />
    </motion.svg>
  );
}
