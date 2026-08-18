import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export interface MaterialImageModalProps {
  images: string[] | null; // null = modal cerrado
  initialIndex?: number;   // default 0
  onClose: () => void;
}

export function MaterialImageModal({ images, initialIndex = 0, onClose }: MaterialImageModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (images) {
      setIndex(initialIndex);
    }
  }, [images, initialIndex]);

  if (!images || images.length === 0) return null;

  const currentImage = images[index];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl max-h-full w-full h-full flex flex-col items-center justify-center group"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 flex items-center gap-4 z-10">
          {images.length > 1 && (
            <div className="text-white text-[13px] font-medium bg-black/50 px-3 py-1.5 rounded-full">
              {index + 1} / {images.length}
            </div>
          )}
          <button 
            onClick={onClose} 
            className="bg-black/50 text-white hover:bg-black/80 p-2 rounded-full cursor-pointer transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={() => setIndex(prev => prev === 0 ? images.length - 1 : prev - 1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/80 p-2.5 rounded-full cursor-pointer transition-colors z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={() => setIndex(prev => prev === images.length - 1 ? 0 : prev + 1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/80 p-2.5 rounded-full cursor-pointer transition-colors z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={32} />
            </button>
          </>
        )}

        <img src={currentImage} alt="Material Preview" className="max-w-full max-h-full object-contain rounded-md shadow-2xl" />
      </div>
    </div>
  );
}
