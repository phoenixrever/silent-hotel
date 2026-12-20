"use client";

import { useFormStatus } from "react-dom";

type InquirySubmitButtonProps = {
  label: string;
  disabled?: boolean;
};

export function InquirySubmitButton({
  label,
  disabled = false,
}: InquirySubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      className="form-submit"
      type="submit"
      disabled={pending || disabled}
      aria-busy={pending}
    >
      {pending ? `${label}…` : label}
    </button>
  );
}
