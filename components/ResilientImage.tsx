'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: StaticImageData;
  alt: string;
  title: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export default function ResilientImage({
  src,
  alt,
  title,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#070b14] via-[#050508] to-[#110814] p-6 text-center">
        <Sparkles className="mb-3 h-7 w-7 text-[#00d4ff]" aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-wider text-white uppercase">
          {title}
        </p>
        <p className="mt-1 text-xs text-slate-400">Skeleton Dance Crew Stage Visual</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
