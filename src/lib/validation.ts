import { z } from "zod";
import { PREFERRED_SERVICES } from "./data";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  preferredService: z.enum(PREFERRED_SERVICES).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please share a few more details (min. 10 characters).").max(2000),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
