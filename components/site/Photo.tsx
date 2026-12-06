import Image from 'next/image';
import type { Img } from '@/lib/types';

/** A work at its natural proportions, with a blurred placeholder while it loads. */
export default function Photo({
  img,
  alt,
  sizes,
  priority = false,
  className = '',
}: {
  img: Img;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={img.url}
      alt={alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      priority={priority}
      placeholder={img.blur ? 'blur' : 'empty'}
      blurDataURL={img.blur || undefined}
      className={`h-auto w-full ${className}`}
    />
  );
}
