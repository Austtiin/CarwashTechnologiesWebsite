/**
 * next/image loader for the static export. Points at the resized WebP copies that
 * scripts/optimize-site-images.js writes to public/sized. Keep the widths there
 * in step with deviceSizes and imageSizes in next.config.js.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  // SVGs and anything outside the two image folders are served as they are.
  if (!/^\/(imgs|logos)\/.+\.(webp|jpe?g|png)$/i.test(src)) return src;
  // Encoded because a space inside srcset would split the URL.
  return encodeURI(`/sized${src}-${width}.webp`);
}
