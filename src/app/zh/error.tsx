"use client";

import { ErrorView } from "@/components/error-view";

export default function ChineseError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorView locale="zh" error={error} retry={retry} />;
}
