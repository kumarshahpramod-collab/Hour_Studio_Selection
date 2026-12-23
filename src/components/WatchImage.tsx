import { useState } from 'react';
import { Watch } from 'lucide-react';

interface WatchImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function WatchImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: WatchImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-surface-container to-secondary-container/40 text-on-surface-variant ${className}`}
        role="img"
        aria-label={alt}
      >
        <Watch className="h-8 w-8 text-secondary/70 stroke-[1.5]" aria-hidden="true" />
        <span className="max-w-[80%] text-center text-xs font-medium text-on-surface-variant">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-surface-container-low ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
