import { z } from "zod";

export const inquirySchema = z.object({
  locale: z.enum(["ja", "en", "zh"]),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().pipe(z.email().max(254)),
  phone: z.string().trim().max(40),
  category: z.enum(["stay", "onsen", "access", "other"]),
  message: z.string().trim().min(10).max(5000),
  privacy: z.literal("true"),
  company: z.string().max(200),
});

export type InquiryField =
  | "name"
  | "email"
  | "phone"
  | "category"
  | "message"
  | "privacy";

export type InquiryState = {
  status:
    | "idle"
    | "success"
    | "invalid"
    | "rateLimited"
    | "unavailable"
    | "error";
  attempt?: number;
  fieldErrors?: Partial<
    Record<InquiryField, "required" | "invalid" | "email" | "message" | "privacy">
  >;
};

export const initialInquiryState: InquiryState = { status: "idle" };
