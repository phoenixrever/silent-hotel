"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { SiteIcon } from "@/components/site-icon";

export type PhotoImage = {
  src: string;
  alt: string;
};

type PhotoViewerProps = {
  className?: string;
  imageClassName?: string;
  images: PhotoImage[];
  mode?: "single" | "carousel";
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
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [trackEdges, setTrackEdges] = useState({ left: false, right: false });
  const trackRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("photos");

  useEffect(() => {
    if (mode !== "carousel" || images.length <= 1) return;
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      const node = trackRef.current;
      if (!node) return;
      const maxScroll = node.scrollWidth - node.clientWidth;
      setTrackEdges({
        left: node.scrollLeft > 4,
        right: maxScroll > 4 && node.scrollLeft < maxScroll - 4,
      });
    }

    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateEdges)
        : null;
    observer?.observe(track);

    return () => {
      track.removeEventListener("scroll", updateEdges);
      observer?.disconnect();
    };
  }, [mode, images.length]);

  if (images.length === 0) return null;

  const currentIndex =
    mode === "carousel" ? Math.min(selectedIndex, images.length - 1) : 0;
  const mainImage = images[currentIndex];
  const counterLabel = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

  function selectCarouselPhoto(nextIndex: number) {
    setSelectedIndex(nextIndex);
    const track = trackRef.current;
    const thumb = track?.children[nextIndex] as HTMLElement | undefined;
    if (track && thumb) {
      const targetLeft =
        thumb.offsetLeft - (track.clientWidth - thumb.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }

  return (
    <div className={`photo-viewer photo-viewer--${mode} ${className}`.trim()}>
      <button
        type="button"
        className="photo-viewer__main"
        aria-label={t("zoomAction", { alt: mainImage.alt })}
        onClick={() => setActiveIndex(currentIndex)}
      >
        <Image
          key={
            mode === "carousel" ? `${mainImage.src}-${currentIndex}` : undefined
          }
          src={mainImage.src}
          alt={mainImage.alt}
          fill
          sizes={sizes}
          preload={preload}
          className={
            mode === "carousel"
              ? `photo-viewer__main-fade ${imageClassName ?? ""}`.trim()
              : imageClassName
          }
        />
        <ZoomIcon />
        {badge ? (
          <span className="reference-photo__badge">{badge}</span>
        ) : null}
        {mode === "carousel" && images.length > 1 ? (
          <span className="photo-viewer__counter" aria-hidden="true">
            {counterLabel}
          </span>
        ) : null}
      </button>
      {mode === "carousel" && images.length > 1 ? (
        <div
          className="photo-viewer__track-wrap"
          data-fade-left={trackEdges.left ? "true" : undefined}
          data-fade-right={trackEdges.right ? "true" : undefined}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              selectCarouselPhoto(
                (currentIndex - 1 + images.length) % images.length,
              );
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              selectCarouselPhoto((currentIndex + 1) % images.length);
            }
          }}
        >
          <button
            type="button"
            className="photo-viewer__track-arrow"
            aria-label={t("previousPhoto")}
            onClick={() =>
              selectCarouselPhoto(
                (currentIndex - 1 + images.length) % images.length,
              )
            }
          >
            <SiteIcon name="chevron-left" />
          </button>
          <div className="photo-viewer__track" ref={trackRef}>
            {images.map((image, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  type="button"
                  key={`${image.src}-${index}`}
                  className={`photo-viewer__track-item${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  aria-label={`${image.alt} (${t("photoCounter", {
                    current: index + 1,
                    total: images.length,
                  })})`}
                  onClick={() => selectCarouselPhoto(index)}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 24vw, 120px"
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="photo-viewer__track-arrow"
            aria-label={t("nextPhoto")}
            onClick={() =>
              selectCarouselPhoto((currentIndex + 1) % images.length)
            }
          >
            <SiteIcon name="chevron-right" />
          </button>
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
    onActiveIndexChange((activeIndex + offset + images.length) % images.length);
  }

  function closeViewer() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLElement>) {
    if (event.target === event.currentTarget) {
      closeViewer();
    }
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
      onClick={handleBackdropClick}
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
      <div className="photo-lightbox__panel" onClick={handleBackdropClick}>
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
          onClick={handleBackdropClick}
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
              <SiteIcon name="chevron-left" />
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
              <SiteIcon name="chevron-right" />
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
