import React, { useState, useEffect, useRef } from 'react';
import { Anchor } from 'lucide-react';

interface BlurImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
}

export default function BlurImage({
  src,
  alt,
  className = '',
  wrapperClassName = 'w-full h-full',
  loading = 'lazy',
  decoding = 'async',
  ...props
}: BlurImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0A1526] via-[#0F1D32] to-[#050A14] flex flex-col items-center justify-center p-6 text-center border border-white/10 ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Anchor className="w-8 h-8 text-[#D4AF37]/60 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-serif text-slate-300 max-w-[200px] leading-snug">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden relative bg-[#0A1526] flex items-center justify-center ${wrapperClassName}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`
          w-full h-full object-cover transition-opacity duration-200 ease-out
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
          ${className}
        `}
        {...props}
      />
    </div>
  );
}
