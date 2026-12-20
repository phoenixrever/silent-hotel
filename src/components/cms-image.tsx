import { PhotoViewer } from "@/components/photo-viewer";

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
    <PhotoViewer
      className="cms-image__viewer"
      imageClassName={className}
      images={[{ src, alt }]}
      sizes={sizes}
    />
  );
}
