"use client";

import { ErrorView } from "@/components/error-view";

export default function EnglishError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorView locale="en" error={error} retry={retry} />;
}
