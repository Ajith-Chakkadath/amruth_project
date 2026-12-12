import Image, { type ImageProps } from "next/image";

type CmsImageProps = Omit<ImageProps, "src"> & { src: string };

function canUseNextImage(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" &&
      (url.hostname.endsWith(".amazonaws.com") || url.hostname === "www.figma.com");
  } catch {
    return false;
  }
}

export default function CmsImage({ src, alt, ...props }: CmsImageProps) {
  if (canUseNextImage(src)) {
    return <Image src={src} alt={alt} {...props} />;
  }

  // CMS installations may contain legacy image hosts that are not configured for optimization.
  // Keep those images functional while all local and supported remote assets use next/image.
  const { blurDataURL, fill, loader, placeholder, preload, priority, quality, ...imgProps } = props;
  void blurDataURL;
  void fill;
  void loader;
  void placeholder;
  void preload;
  void priority;
  void quality;
  // Legacy CMS image hosts are intentionally kept on the native element because
  // they are not safe to add to next/image's remote allowlist at runtime.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} {...imgProps} />;
}
