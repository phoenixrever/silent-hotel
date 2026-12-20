import { CmsImage } from "@/components/cms-image";
import { ReferencePhoto } from "@/components/reference-photo";
import { SiteIcon } from "@/components/site-icon";
import type { AppLocale } from "@/i18n/routing";
import type { PageFeature } from "./content-types";

type RoomsSectionProps = {
  locale: AppLocale;
  title: string;
  description: string;
  sectionTitle: string;
  features: PageFeature[];
};

type RoomFactIconName = "area" | "guests" | "bed" | "bath";

const roomFactIconTerms: Array<{
  terms: string[];
  icon: RoomFactIconName;
}> = [
  { terms: ["広さ", "面積", "floor area", "area", "size", "面积"], icon: "area" },
  {
    terms: ["定員", "人数", "capacity", "occupancy", "guest"],
    icon: "guests",
  },
  {
    terms: ["ベッド", "布団", "寝具", "床型", "床铺", "bed"],
    icon: "bed",
  },
  { terms: ["浴室", "風呂", "bath", "浴池"], icon: "bath" },
];

function getRoomFactIcon(label: string): RoomFactIconName | null {
  const normalizedLabel = label.trim().toLowerCase();
  return (
    roomFactIconTerms.find(({ terms }) =>
      terms.some((term) => normalizedLabel.includes(term.toLowerCase())),
    )?.icon ?? null
  );
}

function RoomPhoto({ room, index }: { room: PageFeature; index: number }) {
  const sizes = "(max-width: 640px) 100vw, 44vw";

  if (!room.imageUrl) {
    return (
      <ReferencePhoto
        className="room-row-photo"
        kind={index === 1 ? "roomOpenAir" : "room"}
        sizes={sizes}
      />
    );
  }

  return (
    <figure className="reference-photo room-row-photo">
      <div className="reference-photo__frame">
        <CmsImage
          src={room.imageUrl}
          alt={room.imageAlt || room.title}
          sizes={sizes}
          className="reference-photo__image"
        />
      </div>
    </figure>
  );
}

export function RoomsSection({
  locale,
  title,
  description,
  sectionTitle,
  features,
}: RoomsSectionProps) {
  return (
    <section className="room-catalog section-shell" aria-label={sectionTitle}>
      <div className="room-catalog-heading">
        <p className="section-kicker">
          {locale === "ja" ? "客室の選び方" : title}
        </p>
        <h2>
          {locale === "ja" ? "窓辺、灯り、湯の静けさから選ぶ" : description}
        </h2>
      </div>
      <nav
        className="room-index"
        aria-label={
          locale === "ja" ? "客室一覧" : locale === "zh" ? "客房列表" : "Room list"
        }
      >
        {features.map((room, index) => (
          <a key={room.id ?? room.title} href={`#room-${index + 1}`}>
            {room.meta ? <span>{room.meta}</span> : null}
            <strong>{room.title}</strong>
            {room.specs?.length ? (
              <small>
                {[room.specs[0]?.value, room.specs[1]?.value]
                  .filter(Boolean)
                  .join(" / ")}
              </small>
            ) : null}
            <SiteIcon
              name="chevron-right"
              className="room-index__icon"
            />
          </a>
        ))}
      </nav>
      <div className="room-list">
        {features.map((room, index) => (
          <article
            className="room-row"
            id={`room-${index + 1}`}
            key={room.id ?? room.title}
          >
            <RoomPhoto room={room} index={index} />
            <div className="room-row-copy">
              {room.meta ? <p className="room-meta">{room.meta}</p> : null}
              <h3>{room.title}</h3>
              <p>{room.text}</p>
              {room.details ? <p>{room.details}</p> : null}
              {room.specs?.length ? (
                <dl className="room-facts">
                  {room.specs.map((spec) => {
                    const icon = getRoomFactIcon(spec.label);

                    return (
                      <div key={spec.label}>
                        <dt>
                          {icon ? (
                            <SiteIcon
                              name={icon}
                              className="room-fact__icon"
                            />
                          ) : null}
                          {spec.label}
                        </dt>
                        <dd>{spec.value}</dd>
                      </div>
                    );
                  })}
                </dl>
              ) : null}
              {room.price ? (
                <div className="room-price">
                  {room.priceLabel ? <span>{room.priceLabel}</span> : null}
                  <strong>{room.price}</strong>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

type RoomServiceSectionProps = {
  items: PageFeature[];
};

export function RoomServiceSection({ items }: RoomServiceSectionProps) {
  return (
    <section className="room-service section-shell" aria-label="ご滞在のご案内">
      <div className="room-service-heading">
        <p className="section-kicker">滞在について</p>
        <h2>到着前と館内で知っておくこと</h2>
      </div>
      <div className="room-service-list">
        {items.map((item) => (
          <article key={item.title}>
            <p>{item.meta}</p>
            <h3>{item.title}</h3>
            <div>{item.text}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
