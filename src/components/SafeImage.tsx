import {useState} from 'react';
import {Droplets} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({src, alt, className = '', fallbackLabel}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#e7f1ef] via-[#f1f5f4] to-[#ddeae7] text-[#4b5f5c] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-7 h-7 opacity-60 mb-1.5" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#3b4f4c] px-3 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
