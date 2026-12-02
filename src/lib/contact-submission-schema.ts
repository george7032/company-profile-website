import { z } from "zod";

export const contactTopics = [
  "Management system",
  "Website",
  "Data and reporting",
  "Networking",
  "AI agents",
  "Other",
] as const;

export const contactSubmissionSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
    email: z.string().trim().email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer.").transform((value) => value.toLowerCase()),
    organization: z.string().trim().max(120, "Organization must be 120 characters or fewer.").optional().default(""),
    phone: z.string().trim().max(32, "Phone number must be 32 characters or fewer.").optional().default(""),
    topic: z.enum(contactTopics),
    message: z.string().trim().min(10, "Please add a little more detail.").max(2000, "Message must be 2,000 characters or fewer."),
    website: z.string().max(200).optional().default(""),
  })
  .strict();

export type ContactSubmission = z.output<typeof contactSubmissionSchema>;
export type ContactSubmissionField = Exclude<keyof ContactSubmission, "website">;