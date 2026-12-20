"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export type PhotoImage = {
  src: string;
  alt: string;
};

type PhotoViewerProps = {
  className?: string;
  imageClassName?: string;
  images: PhotoImage[];
  mode?: "single" | "gallery";
  badge?: string;
  preload?: boolean;
  sizes: string;
};

export function PhotoViewer({
  className = "",
  imageClassName,
  images,
  mode = "single",
  badge,
  preload = false,
  sizes,
}: PhotoViewerProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const t = useTranslations("photos");
  const visibleThumbnails = images.slice(1, 4);

  if (images.length === 0) return null;

  return (
    <div
      className={`photo-viewer photo-viewer--${mode} ${className}`.trim()}
    >
      <button
        type="button"
        className="photo-viewer__main"
        aria-label={t("zoomAction", { alt: images[0].alt })}
        onClick={() => setActiveIndex(0)}
      >
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          sizes={sizes}
          preload={preload}
          className={imageClassName}
        />
        <ZoomIcon />
        {badge ? (
          <span className="reference-photo__badge">{badge}</span>
        ) : null}
      </button>
      {mode === "gallery" && visibleThumbnails.length > 0 ? (
        <div
          className={`photo-viewer__thumbnails photo-viewer__thumbnails--${visibleThumbnails.length}`}
        >
          {visibleThumbnails.map((image, index) => {
            const imageIndex = index + 1;
            const remainingCount =
              imageIndex === 3 ? images.length - visibleThumbnails.length - 1 : 0;

            return (
              <button
                type="button"
                className="photo-viewer__thumbnail"
                key={`${image.src}-${imageIndex}`}
                aria-label={t("zoomGalleryAction", {
                  current: imageIndex + 1,
                  alt: image.alt,
                })}
                onClick={() => setActiveIndex(imageIndex)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 30vw, 10vw"
                />
                <ZoomIcon />
                {remainingCount > 0 ? (
                  <span className="photo-viewer__remaining">
                    +{remainingCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
      {activeIndex !== null ? (
        <PhotoLightbox
          activeIndex={activeIndex}
          images={images}
          onActiveIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      ) : null}
    </div>
  );
}

function ZoomIcon() {
  return (
    <span className="photo-viewer__zoom-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5M10.8 7.5v6.6M7.5 10.8h6.6" />
      </svg>
    </span>
  );
}

function PhotoLightbox({
  activeIndex,
  images,
  onActiveIndexChange,
  onClose,
}: {
  activeIndex: number;
  images: PhotoImage[];
  onActiveIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const t = useTranslations("photos");
  const activeImage = images[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function movePhoto(offset: number) {
    onActiveIndexChange(
      (activeIndex + offset + images.length) % images.length,
    );
  }

  function closeViewer() {
    onClose();
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="photo-lightbox"
      aria-label={t("galleryLabel")}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        closeViewer();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeViewer();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeViewer();
          return;
        }
        if (images.length < 2) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          movePhoto(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          movePhoto(1);
        }
      }}
    >
      <div className="photo-lightbox__panel">
        <button
          type="button"
          className="photo-lightbox__close"
          aria-label={t("closeViewer")}
          autoFocus
          onClick={closeViewer}
        >
          ×
        </button>
        <div
          className="photo-lightbox__stage"
          onPointerDown={(event) => {
            if (event.pointerType !== "touch") return;
            swipeStartX.current = event.clientX;
          }}
          onPointerUp={(event) => {
            const startX = swipeStartX.current;
            swipeStartX.current = null;
            if (startX === null || images.length < 2) return;

            const distance = event.clientX - startX;
            if (Math.abs(distance) > 48) {
              movePhoto(distance < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            swipeStartX.current = null;
          }}
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="100vw"
            className="photo-lightbox__image"
          />
        </div>
        {images.length > 1 ? (
          <div className="photo-lightbox__controls">
            <button
              type="button"
              aria-label={t("previousPhoto")}
              onClick={() => movePhoto(-1)}
            >
              ‹
            </button>
            <span aria-live="polite">
              {t("photoCounter", {
                current: activeIndex + 1,
                total: images.length,
              })}
            </span>
            <button
              type="button"
              aria-label={t("nextPhoto")}
              onClick={() => movePhoto(1)}
            >
              ›
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
