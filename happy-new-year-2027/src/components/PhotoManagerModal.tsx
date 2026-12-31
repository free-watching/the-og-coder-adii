import { useRef } from 'react';
import { ImagePlus, RotateCcw, X } from 'lucide-react';
import { PolaroidArtwork } from './PolaroidArtwork';
import type { MemoryPhoto } from '../data/wishConfig';

interface PhotoManagerModalProps {
  open: boolean;
  onClose: () => void;
  photos: (string | null)[];
  memories: MemoryPhoto[];
  onUploadPhoto: (index: number, dataUrl: string) => void;
  onResetPhotos: () => void;
  onJumpToMemories: () => void;
}

function compressImageToDataUrl(file: File, maxSize = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function PhotoManagerModal({
  open,
  onClose,
  photos,
  memories,
  onUploadPhoto,
  onResetPhotos,
  onJumpToMemories,
}: PhotoManagerModalProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (!open) return null;

  const handleFileChange = async (index: number, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onUploadPhoto(index, dataUrl);
    } catch {
      // Ignore corrupt image files silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1842]/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Manage Polaroid photos"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#1b2b6b]/95 p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-white">Your 3 Polaroid Photos</h2>
            <p className="mt-1 text-sm text-indigo-100/75">
              Choose three photos to appear inside the floating lanterns at the end.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {memories.map((memory, idx) => {
            const activeSrc = photos[idx] || memory.src || '';
            return (
              <div key={memory.id} className="flex flex-col">
                <input
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    handleFileChange(idx, e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => inputRefs.current[idx]?.click()}
                  className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#fffdf8] p-2.5 pb-9 text-left shadow-lg transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#fffdf8]">
                    {activeSrc ? (
                      <img
                        src={activeSrc}
                        alt={`Memory ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <PolaroidArtwork variant={memory.variant} index={idx} />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#1b275c]">
                        <ImagePlus className="h-3.5 w-3.5" />
                        {activeSrc ? 'Replace' : 'Add photo'}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 truncate text-center font-serif text-xs italic text-[#2f3b6e]">
                    {memory.caption}
                  </p>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onResetPhotos}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-indigo-100/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset photos
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-sm text-indigo-100/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Done
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToMemories();
              }}
              className="wish-cta rounded-full px-5 py-2 text-sm font-medium"
            >
              Preview lanterns →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
