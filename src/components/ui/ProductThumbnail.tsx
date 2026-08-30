import React from 'react';
import Image from 'next/image';

interface ProductThumbnailProps {
  item: {
    name?: string;
    image?: string;
    images?: string[];
    [key: string]: any;
  };
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ProductThumbnail({ 
  item, 
  fill = true, 
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false
}: ProductThumbnailProps) {
  const previewImg = item.images && item.images.length > 0 ? item.images[0] : item.image;
  const isVideo = previewImg?.match(/\.(mp4|mov|webm)$/i) || previewImg?.includes('/video/upload/');

  if (isVideo) {
    return (
      <video
        src={previewImg}
        muted
        loop
        playsInline
        onMouseEnter={(e) => e.currentTarget.play()}
        onMouseLeave={(e) => e.currentTarget.pause()}
        className={`object-cover w-full h-full bg-black ${className}`}
      />
    );
  }

  return (
    <Image
      src={previewImg || '/placeholder.png'}
      alt={item.name || 'Product Image'}
      fill={fill}
      sizes={fill ? sizes : undefined}
      priority={priority}
      quality={90}
      className={`object-cover ${className}`}
    />
  );
}
