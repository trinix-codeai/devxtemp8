import { useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ImageGalleryProps {
    images: string[];
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) return null;

    const handleOpen = (index: number) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const handleClose = () => {
        setLightboxOpen(false);
        document.body.style.overflow = 'unset';
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden h-[400px] md:h-[500px]">
                {/* Main Image */}
                <div
                    className="md:col-span-2 row-span-2 relative group cursor-pointer h-[400px] md:h-full"
                    onClick={() => handleOpen(0)}
                >
                    <img src={images[0]} alt="Main" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Thumbnails */}
                {images.slice(1, 5).map((img, idx) => {
                    const isLast = idx === 3 && images.length > 5;
                    return (
                        <div
                            key={idx}
                            className="hidden md:block relative group cursor-pointer overflow-hidden h-full"
                            onClick={() => handleOpen(idx + 1)}
                        >
                            <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                            {isLast && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm">
                                    <div className="text-center text-white font-bold flex flex-col items-center">
                                        <ImageIcon className="w-6 h-6 mb-1" />
                                        <span>+{images.length - 5} photos</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {typeof document !== 'undefined' && lightboxOpen && (
                <AnimatePresence>
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-black/50 rounded-full hover:bg-white/20 transition-colors z-50"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <button
                            onClick={prevImage}
                            className="absolute left-4 p-3 text-white/70 hover:text-white bg-black/50 rounded-full hover:bg-white/20 transition-colors z-50"
                        >
                            ←
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 p-3 text-white/70 hover:text-white bg-black/50 rounded-full hover:bg-white/20 transition-colors z-50"
                        >
                            →
                        </button>

                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="w-full h-full max-w-6xl max-h-[85vh] p-4 flex items-center justify-center relative"
                            onClick={handleClose}
                        >
                            <img
                                src={images[currentIndex]}
                                alt={`Gallery image ${currentIndex + 1}`}
                                className="max-w-full max-h-full object-contain select-none"
                                onClick={e => e.stopPropagation()}
                            />
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
                                {currentIndex + 1} / {images.length}
                            </div>
                        </motion.div>
                    </div>
                </AnimatePresence>
            )}
        </>
    );
};

export default ImageGallery;
