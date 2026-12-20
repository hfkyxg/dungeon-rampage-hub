'use client';

import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

interface GameAssetImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function GameAssetImage({
  src,
  alt,
  className = 'h-12 w-12 rounded-xl object-cover',
  fallbackLabel,
}: GameAssetImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    const initials = (fallbackLabel || alt).slice(0, 2).toUpperCase();
    return (
      <div
        className={`flex items-center justify-center border border-purple-500/30 bg-gradient-to-br from-zinc-800 to-zinc-950 font-bold text-purple-300 ${className}`}
        title={alt}
      >
        {initials || <Shield className="h-5 w-5" />}
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
