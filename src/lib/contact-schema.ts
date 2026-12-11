import { z } from "zod";

export const PROJECT_TYPES = [
  "Web Development",
  "Mobile App Development",
  "Software Development",
  "Financial Technology / AI",
  "Product Inquiry",
  "Other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const BUDGET_BY_PROJECT_TYPE: Record<ProjectType, readonly string[]> = {
  "Web Development": [
    "Under $500",
    "$500–$1,000",
    "$1,000–$3,000",
    "$3,000–$5,000",
    "$5,000–$10,000",
    "$10,000–$25,000",
    "$25,000+",
  ],
  "Mobile App Development": [
    "Under $1,000",
    "$1,000–$3,000",
    "$3,000–$5,000",
    "$5,000–$10,000",
    "$10,000–$20,000",
    "$20,000–$50,000",
    "$50,000+",
  ],
  "Software Development": [
    "Under $1,000",
    "$1,000–$5,000",
    "$5,000–$10,000",
    "$10,000–$25,000",
    "$25,000–$50,000",
    "$50,000–$100,000",
    "$100,000+",
  ],
  "Financial Technology / AI": [
    "Under $2,000",
    "$2,000–$5,000",
    "$5,000–$10,000",
    "$10,000–$25,000",
    "$25,000–$50,000",
    "$50,000–$100,000",
    "$100,000+",
  ],
  "Product Inquiry": [
    "Under $500",
    "$500–$1,000",
    "$1,000–$5,000",
    "$5,000–$10,000",
    "$10,000+",
  ],
  Other: [
    "Under $500",
    "$500–$1,000",
    "$1,000–$5,000",
    "$5,000–$10,000",
    "$10,000–$25,000",
    "$25,000+",
  ],
};

export const contactSchema = z
  .object({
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
    budgetRange: z
      .string()
      .trim()
      .min(1, "Please select a budget range."),
    description: z
      .string()
      .trim()
      .min(15, "Please provide at least 15 characters describing your project.")
      .max(3000, "Project description must be 3000 characters or fewer."),
    // Honeypot field for spam protection (must stay empty)
    website: z.string().max(0, "Invalid submission.").optional().default(""),
    // Timestamp when the form was rendered (anti-bot timing check)
    formStartedAt: z.number().optional(),
  })
  .superRefine((data, ctx) => {
    const allowedBudgets = BUDGET_BY_PROJECT_TYPE[data.projectType];
    if (!allowedBudgets.includes(data.budgetRange)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["budgetRange"],
        message:
          "Please select a valid budget range for the selected project type.",
      });
    }
  });

export type ContactFormInput = z.infer<typeof contactSchema>;
