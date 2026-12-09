import { z } from "zod";

export const inquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(120),
    email: z.string().trim().email("Please enter a valid email address.").max(200),
    phone: z.string().trim().max(40).optional(),
    checkIn: z
      .string()
      .trim()
      .max(20)
      .optional()
      .refine((value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value), {
        message: "Please use a valid date.",
      }),
    checkOut: z
      .string()
      .trim()
      .max(20)
      .optional()
      .refine((value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value), {
        message: "Please use a valid date.",
      }),
    guests: z
      .string()
      .trim()
      .max(3)
      .optional()
      .refine((value) => !value || /^\d{1,3}$/.test(value), {
        message: "Please enter a number.",
      }),
    message: z
      .string()
      .trim()
      .min(10, "Please tell us a little about your stay.")
      .max(4000),
    consent: z.boolean().refine((value) => value === true, {
      message: "Please confirm we may contact you about your enquiry.",
    }),
  })
  .refine(
    (data) => !data.checkIn || !data.checkOut || data.checkOut >= data.checkIn,
    { message: "Departure must be on or after arrival.", path: ["checkOut"] },
  );

export type InquiryFormValues = z.infer<typeof inquirySchema>;

export const inquiryServerSchema = inquirySchema.extend({
  propertySlug: z.string().trim().max(160).optional(),
  source: z.enum(["homepage", "property", "contact"]).default("homepage"),
});

export type InquiryServerValues = z.infer<typeof inquiryServerSchema>;
