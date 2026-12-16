import { imageSet } from '../../content/images.js';

/** Responsive WebP image with intrinsic dimensions (prevents layout shift). */
export default function Picture({ name, alt, sizes = '100vw', priority = false, className = '' }) {
  const img = imageSet(name);
  return (
    <img
      className={className}
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );
}
