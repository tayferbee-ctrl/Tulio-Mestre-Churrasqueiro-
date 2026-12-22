import { Flame } from 'lucide-react';
import { useState } from 'react';
import type { PhotoAsset } from '../data/siteConfig';

interface SmartImageProps {
  photo: PhotoAsset;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Imagem resiliente com fallback automático para a URL direta do Imgur
 * e fallback visual elegante caso ambas falhem.
 */
export function SmartImage({
  photo,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: SmartImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'broken'>('primary');

  const handleError = () => {
    setStage((prev) => (prev === 'primary' ? 'fallback' : 'broken'));
  };

  if (stage === 'broken') {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#242424] via-[#1c1a18] to-[#171717] p-6 text-center ${className}`}
        role="img"
        aria-label={photo.alt}
      >
        <Flame className="mb-2 h-7 w-7 text-[#EF4444]/80" strokeWidth={1.5} aria-hidden="true" />
        <span className="max-w-[20ch] text-xs leading-relaxed text-[#B8B0A3]">{photo.alt}</span>
      </div>
    );
  }

  return (
    <img
      src={stage === 'primary' ? photo.src : photo.fallbackSrc}
      alt={photo.alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={`h-full w-full object-cover ${objectPosition} ${imgClassName} ${className}`}
    />
  );
}
