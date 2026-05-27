import { useEffect, useState } from "react";
import { RefreshCw, LayoutGrid, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import GalleryCard from "./components/GalleryCard";
import GalleryModal from "./components/GalleryModal";
import { Photo } from "./types";

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);

  const fetchPhotos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/photos");
      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }
      const data = await response.json();
      if (Array.isArray(data)) {
        setPhotos(data);
      } else {
        throw new Error("Invalid API response format");
      }
    } catch (err: any) {
      console.error("Failed to load gallery photos:", err);
      setError(err?.message || "Unable to reach the gallery service");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleNavigate = (direction: number) => {
    if (currentIndex === null || photos.length === 0) return;
    const nextIndex = (currentIndex + direction + photos.length) % photos.length;
    setCurrentIndex(nextIndex);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf8f2] text-[#23150f] relative">
      {/* Subtle Film Grain Layer */}
      <div className="film-grain" />

      {/* Premium Minimal Fluid Header (Non-sticky, clean, borderless) */}
      <div className="w-full max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-4">
        <header className="flex items-center justify-between transition-all duration-300">
          <h1 className="font-serif italic text-2xl md:text-3xl tracking-wide font-normal text-[#442a1e] selection:bg-[#442a1e] selection:text-white">
           beehive wayanad
          </h1>

          <div className="flex items-center gap-4">
            <button
              onClick={fetchPhotos}
              className="p-2.5 text-[#cca073] hover:text-[#442a1e] bg-white/50 hover:bg-white border border-[#eae0d5]/30 rounded-full transition-all outline-hidden cursor-pointer shadow-[0_2px_12px_rgba(68,42,30,0.02)]"
              title="Refresh capture"
              aria-label="Refresh photos list"
            >
              <RefreshCw size={14} className={`${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </header>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 md:px-12 md:py-16">
        <AnimatePresence mode="wait">
          {loading ? (
            /* Loading State */
            <motion.div
              key="loading-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border border-[#442a1e]/10 border-t-[#442a1e] animate-spin" />
              </div>
              <p className="text-xs font-sans text-[#cca073] tracking-widest uppercase mt-6 animate-pulse select-none">
                Developing Film...
              </p>
            </motion.div>
          ) : error ? (
            /* Error State (Designed Elegantly in warm aesthetic) */
            <motion.div
              key="error-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-20 px-6 border border-[#eae0d5]/45 bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_12px_40px_rgba(68,42,30,0.02)]"
            >
              <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4 border border-[#eae0d5]/30">
                <EyeOff size={16} className="text-[#cca073]" />
              </div>
              <h3 className="text-sm font-sans font-medium text-[#442a1e] tracking-wider">
                Connection Pending
              </h3>
              <p className="text-xs text-[#cca073] leading-relaxed font-sans mt-2 max-w-sm mx-auto">
                {error} or host is temporarily offline.
              </p>
              <button
                onClick={fetchPhotos}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-sans tracking-wide bg-[#442a1e] text-white hover:bg-[#3d261c] font-medium rounded-full active:scale-95 transition-all outline-hidden cursor-pointer shadow-[0_4px_16px_rgba(68,42,30,0.15)]"
              >
                Reconnect
              </button>
            </motion.div>
          ) : photos.length === 0 ? (
            /* Empty State */
            <motion.div
              key="empty-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-24 px-6 border border-[#eae0d5]/45 bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_12px_40px_rgba(68,42,30,0.02)]"
            >
              <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4 border border-[#eae0d5]/30">
                <LayoutGrid size={16} className="text-[#cca073]" />
              </div>
              <h3 className="text-xs font-sans tracking-widest uppercase text-[#442a1e] font-medium font-semibold">
                Gallery Empty
              </h3>
              <p className="text-xs text-[#cca073] leading-relaxed font-sans mt-2">
                No captured media found in remote folders. Add photography files to start your luxury visual showcase.
              </p>
              <button
                onClick={fetchPhotos}
                className="mt-6 px-5 py-2.5 text-xs font-sans tracking-wide bg-white/60 hover:bg-white text-[#442a1e] border border-[#eae0d5]/50 hover:border-[#cca073]/40 rounded-full active:scale-95 transition-all outline-hidden cursor-pointer shadow-[0_2px_12px_rgba(68,42,30,0.02)]"
              >
                Refresh Storage
              </button>
            </motion.div>
          ) : (
            /* Gallery Active State */
            <motion.div
              key="gallery-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
            >
              {photos.map((photo, index) => (
                <GalleryCard
                  key={index}
                  photo={photo}
                  index={index}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Minimal Footer */}
      <footer className="py-20 mt-auto bg-transparent">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-center">
          <p className="text-xs font-sans text-[#cca073]/90 tracking-wider">
            &copy; {new Date().getFullYear()} beehive wayanad
          </p>
        </div>
      </footer>

      {/* Fullscreen Photo Modal */}
      <GalleryModal
        photos={photos}
        currentIndex={currentIndex}
        onClose={() => setCurrentIndex(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
