import Image from "next/image";

type MarketingImageProps = Omit<React.ComponentProps<"img">, "src" | "width" | "height"> & {
  src: string;
  width?: number;
  height?: number;
};

/** Shared image boundary for marketing sections; preserves existing classes and sizing. */
export default function MarketingImage({ width, height, ...props }: MarketingImageProps) {
  // CMS content may contain external URLs that are not known at build time.
  // Keep those URLs working without requiring an unsafe catch-all remote host rule.
  const bypassOptimization = /^(https?:|data:|blob:)/i.test(props.src);

  if (width && height) {
    return (
      <Image
        {...props}
        src={props.src}
        alt={props.alt ?? ""}
        width={width}
        height={height}
        unoptimized={bypassOptimization}
      />
    );
  }

  return (
    <Image
      {...props}
      src={props.src}
      alt={props.alt ?? ""}
      fill
      sizes="100vw"
      unoptimized={bypassOptimization}
    />
  );
}
