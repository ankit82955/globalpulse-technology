import { z } from "zod";

export const PROJECT_TYPES = [
  "Web Development",
  "Mobile App Development",
  "Software Development",
  "Financial Technology / AI",
  "Product Inquiry",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Under $2,500",
  "$2,500 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "To Be Discussed",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  projectType: z.enum(PROJECT_TYPES, {
    message: "Please select a project type.",
  }),
  budgetRange: z.enum(BUDGET_RANGES, {
    message: "Please select a budget range.",
  }),
  description: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your project.")
    .max(3000, "Project description must be 3000 characters or fewer."),
  // Honeypot field for spam protection (must stay empty)
  website: z.string().max(0, "Invalid submission.").optional().default(""),
  // Timestamp when the form was rendered (anti-bot timing check)
  formStartedAt: z.number().optional(),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
