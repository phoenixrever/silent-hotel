import { useTranslations } from "next-intl";
import { PhotoViewer } from "@/components/photo-viewer";

const photos = {
  onsen: {
    src: "/images/reference/onsen-winter.jpg",
    attribution: {
      author: "Syuzo Tsushima",
      license: "CC BY 2.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Winter_open-air_bath_(10722386613).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
  room: {
    src: "/images/reference/room-ryokan.jpg",
    attribution: {
      author: "ㇹヮィㇳ",
      license: "CC BY 2.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Interior_of_a_ryokan_room_(2999708441).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
  cuisine: {
    src: "/images/reference/cuisine-kaiseki.jpg",
    attribution: {
      author: "663highland",
      license: "CC BY-SA 3.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Kaiseki_Kai_Tsugaru_Owani_Onsen_Aomori_pref_Japan01s.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  onsenDetail: {
    src: "/images/reference/onsen-geto.jpg",
    attribution: {
      author: "さかおり",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Geto_Hot_Springs_Motoyu_Me_no_Yu_Open-air_bath.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  roomOpenAir: {
    src: "/images/reference/room-openair.jpg",
  },
  cuisineDetail: {
    src: "/images/reference/cuisine-hyotei.jpg",
  },
  cuisineCourse02: {
    src: "/images/reference/cuisine-course-02.jpg",
    attribution: {
      license: "CC BY-SA 3.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Jisaku_Kaiseki_Ryori_02.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  cuisineCourse04: {
    src: "/images/reference/cuisine-course-04.jpg",
    attribution: {
      license: "CC BY-SA 3.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Jisaku_Kaiseki_Ryori_04.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  garden: {
    src: "/images/reference/garden-heian.jpg",
  },
  facility: {
    src: "/images/reference/facility-lobby.jpg",
    attribution: {
      author: "Zairon",
      license: "CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoya_Ryokan_Innen_Lobby.jpg",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  access: {
    src: "/images/reference/access-ninomiya.jpg",
    attribution: {
      author: "Maarten Heerlien",
      license: "CC BY 2.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Exterior_of_Ninomiya_Ryokan_(6454131949).jpg",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
  },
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
