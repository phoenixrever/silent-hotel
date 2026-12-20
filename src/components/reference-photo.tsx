import { useTranslations } from "next-intl";
import { PhotoViewer } from "@/components/photo-viewer";

const photos = {
  onsen: { src: "/images/reference/onsen-winter.jpg" },
  room: { src: "/images/reference/room-ryokan.jpg" },
  cuisine: { src: "/images/reference/cuisine-kaiseki.jpg" },
  onsenDetail: { src: "/images/reference/onsen-geto.jpg" },
  roomOpenAir: { src: "/images/reference/room-openair.jpg" },
  cuisineDetail: { src: "/images/reference/cuisine-hyotei.jpg" },
  cuisineCourse02: { src: "/images/reference/cuisine-course-02.jpg" },
  cuisineCourse04: { src: "/images/reference/cuisine-course-04.jpg" },
  garden: { src: "/images/reference/garden-heian.jpg" },
  facility: { src: "/images/reference/facility-lobby.jpg" },
  access: { src: "/images/reference/access-ninomiya.jpg" },
} as const;

export type ReferencePhotoKind = keyof typeof photos;

export function getReferencePhotoSource(kind: ReferencePhotoKind) {
  return photos[kind].src;
}

type ReferencePhotoProps = {
  alt?: string;
  className?: string;
  kind: ReferencePhotoKind;
  priority?: boolean;
  sizes?: string;
};

type ReferencePhotoGalleryProps = {
  className?: string;
  kinds: readonly ReferencePhotoKind[];
};

export function ReferencePhoto({
  alt,
  className = "",
  kind,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 900px) 46vw, 48vw",
}: ReferencePhotoProps) {
  const t = useTranslations("photos");
  const photo = photos[kind];

  return (
    <figure className={`reference-photo reference-photo--${kind} ${className}`}>
      <div className="reference-photo__frame">
        <PhotoViewer
          className="reference-photo__viewer"
          imageClassName="reference-photo__image"
          images={[{ src: photo.src, alt: alt ?? t(`${kind}Alt`) }]}
          mode="single"
          preload={priority}
          sizes={sizes}
        />
        <span className="reference-photo__badge">{t("badge")}</span>
      </div>
    </figure>
  );
}

export function ReferencePhotoGallery({
  className = "",
  kinds,
}: ReferencePhotoGalleryProps) {
  const t = useTranslations("photos");

  if (kinds.length === 0) return null;

  return (
    <div
      className={`photo-gallery ${className}`}
      role="group"
      aria-label={t("galleryLabel")}
    >
      {kinds.map((kind) => (
        <ReferencePhoto
          key={kind}
          kind={kind}
          sizes="(max-width: 640px) 100vw, 42vw"
        />
      ))}
    </div>
  );
}
