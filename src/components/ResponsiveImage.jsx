import imageManifest from '../data/mediaDimensions.generated.json';

const DEFAULT_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';

export function getOptimizedImageUrl(src, targetWidth = 800) {
  const image = imageManifest[src];
  if (!image) return src;

  const variant =
    image.variants.find((candidate) => candidate.width >= targetWidth) ||
    image.variants[image.variants.length - 1];
  return variant?.url || src;
}

export function ResponsiveImage({
  src,
  alt = '',
  sizes = DEFAULT_SIZES,
  loading = 'lazy',
  decoding = 'async',
  ...imageProps
}) {
  const image = imageManifest[src];

  return (
    <picture style={{ display: 'contents' }}>
      {image && (
        <source
          type="image/webp"
          srcSet={image.variants.map(({ url, width }) => `${url} ${width}w`).join(', ')}
          sizes={sizes}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={image?.width}
        height={image?.height}
        loading={loading}
        decoding={decoding}
        sizes={sizes}
        {...imageProps}
      />
    </picture>
  );
}
