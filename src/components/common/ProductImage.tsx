import React, { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { ProductVisualType } from '@/src/types/store';

interface ProductImageProps {
  src: string;
  alt: string;
  visualType?: ProductVisualType;
  primaryHex?: string;
  accentHex?: string;
  brand?: string;
  sport?: string;
  specLabel?: string;
  className?: string;
  priority?: boolean;
  fit?: 'contain' | 'cover';
  compact?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  primaryHex = '#B5122B',
  brand = 'SPORTS HUB',
  sport,
  specLabel,
  className = '',
  priority = false,
  fit = 'contain',
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (priority || (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0)) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src, priority]);

  if (!src || hasError) {
    if (compact) {
      return (
        <div
          className={`flex flex-col items-center justify-center bg-[#F4F6F8] text-[#777777] w-full h-full p-1 text-center ${className}`}
          role="img"
          aria-label={`${alt} — product photo pending replacement`}
        >
          <Camera className="w-4 h-4 text-[#B5122B]" strokeWidth={1.75} />
        </div>
      );
    }

    return (
      <div
        className={`relative flex flex-col justify-between bg-gradient-to-br from-[#FFFFFF] via-[#F4F6F8] to-[#ECEFF3] text-[#171717] p-4 sm:p-5 w-full h-full select-none ${className}`}
        role="img"
        aria-label={`${alt} — product photo pending replacement`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#777777] truncate">
            {brand}{sport ? ` · ${sport}` : ''}
          </span>
          <span
            className="w-2.5 h-2.5 rounded-full border border-[#E5E5E5] shrink-0"
            style={{ backgroundColor: primaryHex }}
            title="Primary Colorway"
          />
        </div>

        <div className="my-auto flex flex-col items-center text-center px-2">
          <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E5E5E5] shadow-xs flex items-center justify-center mb-2.5">
            <Camera className="w-4 h-4 text-[#B5122B]" strokeWidth={1.75} />
          </div>
          <p className="text-xs font-bold text-[#171717] line-clamp-2 leading-snug max-w-[210px]">
            {alt}
          </p>
          {specLabel && (
            <p className="text-[11px] font-medium text-[#777777] mt-1 truncate max-w-[200px]">
              {specLabel}
            </p>
          )}
        </div>

        <div className="flex items-center justify-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B5122B]">
            Product Photo Pending Replacement
          </span>
        </div>
      </div>
    );
  }

  const isStudioBackdrop =
    src.includes('/studio_') || src.includes('/product_');
  const resolvedFitClass =
    fit === 'cover' || !isStudioBackdrop ? 'object-cover' : 'object-contain';

  return (
    <div className="relative w-full h-full overflow-hidden">
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#F4F6F8] animate-pulse"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={400}
        height={300}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`block w-full h-full transition-opacity duration-200 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${resolvedFitClass} ${className}`}
      />
    </div>
  );
};
