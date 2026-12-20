"use client";

import { ErrorView } from "@/components/error-view";

export default function DefaultError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorView locale="ja" error={error} retry={retry} />;
}
