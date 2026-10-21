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
  sizes = "(max-width: 1023px) calc((100vw - 72px) / 2), (max-width: 1280px) calc((100vw - 192px) / 4), 272px",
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

  const isDataImage = previewImg?.startsWith('data:');
  const cacheBust = item.updatedAt ? `?v=${new Date(item.updatedAt).getTime()}` : '';
  const finalSrc = previewImg ? (previewImg.includes('?') ? previewImg : `${previewImg}${cacheBust}`) : '/placeholder.png';
  const imageAlt = item.imageAlt || item.seoAlt || (item.name ? `${item.name} | MF Khan International Bespoke Tailoring Visakhapatnam` : 'MF Khan International Bespoke Tailoring Visakhapatnam');

  return (
    <Image
      src={finalSrc}
      alt={imageAlt}
      fill={fill}
      sizes={fill ? sizes : undefined}
      priority={priority}
      unoptimized={isDataImage}
      quality={90}
      className={`object-cover ${className}`}
    />
  );
}
