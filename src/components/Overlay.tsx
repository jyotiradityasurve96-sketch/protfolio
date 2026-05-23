"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Section 1: 0% to 22% (Longer fade-out and slower vertical drift)
  const opacity1 = useTransform(progress, [0, 0.10, 0.22], [1, 1, 0], { clamp: true });
  const y1 = useTransform(progress, [0, 0.22], [0, -60], { clamp: true });
  const display1 = useTransform(progress, (p) => (p > 0.24 ? "none" : "flex"));

  // Section 2: 22% to 62% (Slower fade-in, longer stay, slower fade-out, less vertical travel)
  const opacity2 = useTransform(progress, [0.22, 0.32, 0.52, 0.62], [0, 1, 1, 0], { clamp: true });
  const y2 = useTransform(progress, [0.22, 0.62], [60, -60], { clamp: true });
  const display2 = useTransform(progress, (p) => (p < 0.20 || p > 0.64 ? "none" : "flex"));

  // Section 3: 64% to 98% (Slower fade-in, longer stay, slower fade-out, less vertical travel)
  const opacity3 = useTransform(progress, [0.64, 0.74, 0.90, 0.98], [0, 1, 1, 0], { clamp: true });
  const y3 = useTransform(progress, [0.64, 0.98], [60, -60], { clamp: true });
  const display3 = useTransform(progress, (p) => (p < 0.62 ? "none" : "flex"));

  return (
    <div className="absolute inset-0 z-10 pointer-events-none text-white">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1, display: display1 }}
        className="absolute inset-0 flex-col items-center justify-center text-center px-4"
      >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-2xl">
          JYOTIRADITYA SURVE
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 drop-shadow-lg uppercase tracking-widest font-semibold text-white/80">
          Video Editor & Graphic Designer
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2, display: display2 }}
        className="absolute inset-0 flex-col justify-center px-8 md:px-24 text-left"
      >
        <h2 className="text-4xl md:text-6xl font-bold max-w-2xl drop-shadow-2xl mb-6">
          I craft visual stories.
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 max-w-xl leading-relaxed drop-shadow-lg">
          I am a creative Video Editor with experience in corporate and freelance projects. I specialize in engaging short-form content, motion graphics, and continuous learning.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3, display: display3 }}
        className="absolute inset-0 flex-col justify-center items-end px-8 md:px-24 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-bold max-w-2xl drop-shadow-2xl mb-6">
          Turning ideas into visual stories.
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 max-w-xl leading-relaxed drop-shadow-lg">
          Creative editing focused on emotion and impact.
        </p>
      </motion.div>
    </div>
  );
}
