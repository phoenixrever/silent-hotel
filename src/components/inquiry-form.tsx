"use client";

import { useActionState } from "react";
import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { initialInquiryState, type InquiryField } from "@/lib/inquiry";
import { submitInquiry } from "@/actions/submit-inquiry";
import { InquirySubmitButton } from "./inquiry-submit-button";
import { isAppLocale } from "@/i18n/routing";

const categories = ["stay", "onsen", "access", "other"] as const;

type InquiryFormProps = {
  privacyPolicyUrl: string | null;
};

export function InquiryForm({ privacyPolicyUrl }: InquiryFormProps) {
  const t = useTranslations("inquiry");
  const locale = useLocale();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(
    submitInquiry,
    initialInquiryState,
  );
  const localizedLocale = isAppLocale(locale) ? locale : "ja";
  const fieldError = (name: InquiryField) => {
    const error = state.fieldErrors?.[name];
    return error ? t(`validation.${error}`) : null;
  };

  useEffect(() => {
    if (state.status === "invalid") {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    } else if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} className="inquiry-form" action={formAction} noValidate>
      <input type="hidden" name="locale" value={localizedLocale} />
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="form-field">
        <label htmlFor="name">{t("fields.name")}</label>
        <input
          id="name"
          name="name"
          type="text"
          maxLength={100}
          required
          autoComplete="name"
          aria-invalid={Boolean(fieldError("name"))}
          aria-describedby={fieldError("name") ? "name-error" : undefined}
        />
        {fieldError("name") ? (
          <p className="field-error" id="name-error">{fieldError("name")}</p>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="email">{t("fields.email")}</label>
        <input
          id="email"
          name="email"
          type="email"
          maxLength={254}
          required
          autoComplete="email"
          spellCheck={false}
          aria-invalid={Boolean(fieldError("email"))}
          aria-describedby={fieldError("email") ? "email-error" : undefined}
        />
        {fieldError("email") ? (
          <p className="field-error" id="email-error">{fieldError("email")}</p>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="phone">{t("fields.phone")}</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          maxLength={40}
          autoComplete="tel"
          aria-invalid={Boolean(fieldError("phone"))}
          aria-describedby={fieldError("phone") ? "phone-error" : undefined}
        />
        {fieldError("phone") ? (
          <p className="field-error" id="phone-error">{fieldError("phone")}</p>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="category">{t("fields.category")}</label>
        <select
          id="category"
          name="category"
          defaultValue=""
          required
          aria-invalid={Boolean(fieldError("category"))}
          aria-describedby={fieldError("category") ? "category-error" : undefined}
        >
          <option value="" disabled>
            {t("fields.categoryPlaceholder")}
          </option>
          {categories.map((category) => (
            <option value={category} key={category}>
              {t(`fields.categories.${category}`)}
            </option>
          ))}
        </select>
        {fieldError("category") ? (
          <p className="field-error" id="category-error">{fieldError("category")}</p>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="message">{t("fields.message")}</label>
        <textarea
          id="message"
          name="message"
          rows={7}
          maxLength={5000}
          minLength={10}
          required
          aria-invalid={Boolean(fieldError("message"))}
          aria-describedby={fieldError("message") ? "message-error" : undefined}
        />
        {fieldError("message") ? (
          <p className="field-error" id="message-error">{fieldError("message")}</p>
        ) : null}
      </div>
      <div className="form-field form-field-checkbox">
        <label>
          <input
            type="checkbox"
            name="privacy"
            value="true"
            required
            disabled={!privacyPolicyUrl}
            aria-invalid={Boolean(fieldError("privacy"))}
            aria-describedby={fieldError("privacy") ? "privacy-error" : undefined}
          />
          <span>
            {t("fields.privacy")}
            {privacyPolicyUrl ? (
              <>
                {" "}
                <a href={privacyPolicyUrl} target="_blank" rel="noopener noreferrer">
                  {t("fields.privacyLink")}
                </a>
              </>
            ) : null}
          </span>
        </label>
        {!privacyPolicyUrl ? (
          <p className="field-error">{t("status.privacyUnavailable")}</p>
        ) : null}
        {fieldError("privacy") ? (
          <p className="field-error" id="privacy-error">{fieldError("privacy")}</p>
        ) : null}
      </div>
      <div className="form-actions">
        <InquirySubmitButton
          label={t("fields.submit")}
          disabled={!privacyPolicyUrl}
        />
        {state.status !== "idle" ? (
          <p
            className={`form-status is-${state.status}`}
            role={state.status === "success" ? "status" : "alert"}
            aria-live={state.status === "success" ? "polite" : "assertive"}
          >
            {t(`status.${state.status}`)}
          </p>
        ) : null}
      </div>
    </form>
  );
}
