"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import {
  inquirySchema,
  type InquiryState,
} from "@/lib/inquiry";

let cachedLimiter: { key: string; limiter: Ratelimit } | null = null;

function getRateLimiter(url: string, token: string): Ratelimit {
  const key = `${url}\n${token}`;
  if (cachedLimiter?.key === key) return cachedLimiter.limiter;

  const limiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "hotel-inquiry",
  });
  cachedLimiter = { key, limiter };
  return limiter;
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function validationErrors(
  issues: Array<{ path: PropertyKey[]; code: string }>,
): InquiryState["fieldErrors"] {
  const fieldErrors: NonNullable<InquiryState["fieldErrors"]> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field !== "string" || field === "company" || field === "locale") {
      continue;
    }

    if (field === "email" && issue.code === "invalid_format") {
      fieldErrors.email = "email";
    } else if (field === "message" && issue.code === "too_small") {
      fieldErrors.message = "message";
    } else if (field === "privacy") {
      fieldErrors.privacy = "privacy";
    } else if (
      field === "name" ||
      field === "email" ||
      field === "phone" ||
      field === "category" ||
      field === "message"
    ) {
      fieldErrors[field] = issue.code === "too_big" ? "invalid" : "required";
    }
  }

  return fieldErrors;
}

export async function submitInquiry(
  previousState: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const attempt = (previousState.attempt ?? 0) + 1;
  const parsed = inquirySchema.safeParse({
    locale: formData.get("locale"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    category: formData.get("category"),
    message: formData.get("message"),
    privacy: formData.get("privacy"),
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "invalid",
      attempt,
      fieldErrors: validationErrors(parsed.error.issues),
    };
  }

  if (parsed.data.company.length > 0) {
    return { status: "error", attempt };
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  const to = process.env.INQUIRY_TO_EMAIL;
  const privacyPolicyUrl = process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL;

  if (
    !redisUrl ||
    !redisToken ||
    !apiKey ||
    !from ||
    !to ||
    !privacyPolicyUrl ||
    !isHttpsUrl(privacyPolicyUrl)
  ) {
    console.error("Inquiry service configuration is incomplete.");
    return { status: "unavailable", attempt };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const ipAddress =
    requestHeaders.get("x-real-ip")?.trim() ||
    forwardedFor?.split(",")[0]?.trim() ||
    null;
  if (!ipAddress) {
    console.error("Inquiry request did not include a trusted client IP.");
    return { status: "unavailable", attempt };
  }
  const rateLimitKey = createHash("sha256").update(ipAddress).digest("hex");
  const limiter = getRateLimiter(redisUrl, redisToken);

  try {
    const result = await limiter.limit(rateLimitKey);
    if (!result.success) return { status: "rateLimited", attempt };
  } catch (error) {
    console.error("Inquiry rate limiting failed.", error);
    return { status: "unavailable", attempt };
  }

  const resend = new Resend(apiKey);
  const { name, email, phone, category, message, locale } = parsed.data;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Website inquiry [${locale.toUpperCase()} / ${category}]`,
      text: [
        `Language: ${locale}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Telephone: ${phone || "Not provided"}`,
        `Category: ${category}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Inquiry email delivery failed.", error);
      return { status: "error", attempt };
    }
  } catch (error) {
    console.error("Inquiry email delivery failed.", error);
    return { status: "error", attempt };
  }

  return { status: "success", attempt };
}
