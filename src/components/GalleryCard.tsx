import { motion } from "motion/react";
import { Photo } from "../types";

interface GalleryCardProps {
  key?: any;
  photo: Photo;
  index: number;
  onClick: () => void;
}

export default function GalleryCard({ photo, index, onClick }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: Math.min(index * 0.05, 0.6),
        ease: [0.16, 1, 0.3, 1] 
      }}
      onClick={onClick}
      className="group relative overflow-hidden bg-white/30 backdrop-blur-xs aspect-[4/5] md:aspect-[3/4] cursor-pointer rounded-xl border border-white/50 hover:border-[#cca073]/40 shadow-[0_4px_16px_rgba(68,42,30,0.01)] hover:shadow-[0_20px_48px_rgba(68,42,30,0.06)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] select-none"
    >
      <div className="w-full h-full overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          src={photo.url}
          alt={photo.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover object-center filter saturate-[0.9] group-hover:saturate-100 transition-all duration-700"
        />
      </div>
      
      {/* Light warm sheen effect on hover */}
      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-[#cca073]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* Soft warm vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#442a1e]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}

