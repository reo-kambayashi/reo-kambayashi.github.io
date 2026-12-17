type ImageLike = string | { src: string };

// Next.js wraps static image imports in a StaticImageData object ({ src, width, height });
// bundlers that resolve them to a plain URL string (e.g. esbuild's dataurl loader) don't.
// Components read image URLs through this so they work under either convention.
export function assetSrc(image: ImageLike): string {
  return typeof image === 'string' ? image : image.src;
}
