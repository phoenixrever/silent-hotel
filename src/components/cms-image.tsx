import Image from "next/image";

type CmsImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

export function CmsImage({
  src,
  alt,
  sizes,
  className,
}: CmsImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
    />
  );
}
