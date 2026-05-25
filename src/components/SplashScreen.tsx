import React from 'react';
import { motion } from 'motion/react';
import { Sprout } from 'lucide-react';

interface SplashScreenProps {
  onEnter: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onEnter }) => {
  return (
    <div 
      className="bg-primary-sage relative h-screen w-screen overflow-hidden flex flex-col items-center justify-center cursor-pointer select-none"
      onClick={onEnter}
    >
      <motion.div 
        className="flex flex-col items-center justify-center p-8 z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo Image Box styled like the screenshot */}
        <motion.div 
          className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-2xl mb-8 p-6 border border-white/20"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Sprout className="w-full h-full text-white stroke-[1.5]" />
        </motion.div>
        
        {/* Brand Name */}
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
          AgroNexo
        </h1>
        <p className="font-sans text-white/70 text-sm tracking-widest uppercase">
          Toca para comenzar
        </p>
      </motion.div>

      {/* Decorative ambient blurred backgrounds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10dvh] right-[-10dvw] w-[50dvw] h-[50dvw] bg-white/5 rounded-full blur-3xl mix-blend-overlay"></div>
        <div className="absolute bottom-[-10dvh] left-[-10dvw] w-[50dvw] h-[50dvw] bg-black/5 rounded-full blur-3xl mix-blend-overlay"></div>
      </div>
    </div>
  );
};
