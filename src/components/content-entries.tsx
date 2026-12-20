import { useTranslations } from "next-intl";
import { CmsImage } from "@/components/cms-image";
import type { ContentEntry } from "@/lib/sanity";

type ContentEntriesProps = {
  entries: ContentEntry[];
  headingLevel?: "h2" | "h3" | "h4";
};

export function ContentEntries({
  entries,
  headingLevel = "h3",
}: ContentEntriesProps) {
  const t = useTranslations("content");

  if (entries.length === 0) {
    return <p className="empty-note">{t("empty")}</p>;
  }

  const Heading = headingLevel;

  return (
    <div className="content-list">
      {entries.map((entry) => (
        <article className="content-entry" key={entry._id}>
          {entry.imageUrl ? (
            <div className="entry-image">
              <CmsImage
                src={entry.imageUrl}
                alt={entry.imageAlt || entry.title}
                sizes="(max-width: 720px) 100vw, 48vw"
              />
            </div>
          ) : null}
          <div className="entry-copy">
            <Heading>{entry.title}</Heading>
            <p>{entry.description}</p>
            {entry.details ? <p>{entry.details}</p> : null}
          </div>
        </article>
      ))}
    </div>
  );
}
