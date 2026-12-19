import { SanityStudio } from "@/components/sanity-studio";
import { hasSanityConfig } from "@/lib/sanity";

export default function StudioPage() {
  if (!hasSanityConfig) {
    return (
      <main>
        <h1>Sanity Studio is not configured</h1>
        <p>
          Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to
          enable the content studio.
        </p>
      </main>
    );
  }

  return <SanityStudio />;
}
