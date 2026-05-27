import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Photo } from "../types";
import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface GalleryModalProps {
  photos: Photo[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}

export default function GalleryModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: GalleryModalProps) {
  const isOpen = currentIndex !== null;
  const currentPhoto = currentIndex !== null ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onNavigate]);

  if (!isOpen || !currentPhoto) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-[#1c100b]/98 backdrop-blur-3xl transition-all duration-300" />
        
        {/* Fullscreen interactive container */}
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 select-none outline-hidden">
          {/* Top Header Controls (Minimalist macOS look) */}
          <div className="absolute top-0 inset-x-0 h-24 px-6 md:px-12 flex items-center justify-between pointer-events-none z-10">
            <div className="text-[10px] md:text-xs font-sans tracking-[0.2em] text-[#d4bca0] uppercase">
              {currentIndex + 1} &mdash; {photos.length}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="p-3 text-[#d4bca0] hover:text-white hover:scale-105 active:scale-95 transition-all outline-hidden rounded-full bg-white/5 border border-white/10 hover:bg-white/15 pointer-events-auto cursor-pointer shadow-xl backdrop-blur-md"
              aria-label="Close modal"
            >
              <X size={15} strokeWidth={1.5} />
            </Button>
          </div>

          {/* Previous Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate(-1)}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3.5 text-[#d4bca0] hover:text-white hover:scale-110 active:scale-95 transition-all outline-hidden rounded-full bg-white/5 border border-white/10 hover:bg-white/15 shadow-xl z-10 cursor-pointer backdrop-blur-md"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} strokeWidth={1.5} />
          </Button>

          {/* Central Display */}
          <div className="relative max-w-5xl max-h-[75vh] md:max-h-[82vh] flex items-center justify-center z-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPhoto.url}
                initial={{ opacity: 0, scale: 0.98, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -5 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                src={currentPhoto.url}
                alt={currentPhoto.name}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] md:max-h-[82vh] object-contain rounded-xs shadow-[0_24px_80px_rgba(0,0,0,0.95)] select-none"
              />
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate(1)}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3.5 text-[#d4bca0] hover:text-white hover:scale-110 active:scale-95 transition-all outline-hidden rounded-full bg-white/5 border border-white/10 hover:bg-white/15 shadow-xl z-10 cursor-pointer backdrop-blur-md"
            aria-label="Next photo"
          >
            <ChevronRight size={22} strokeWidth={1.5} />
          </Button>
        </div>
      </DialogPortal>
    </Dialog>
  );
}

