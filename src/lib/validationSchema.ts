import { z } from "zod";

export const onboardingSchema = z.object({
    fullName: z.string()
        .min(2, "Too short, min 2 characters")
        .max(80, "Too long, max 80 characters")
        .regex(/^[a-zA-Z\s'-]+$/, "Only letters, spaces, apostrophes and hyphens allowed"),

    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email format"),

    companyName: z.string()
        .min(2, "Too short, min 2 characters")
        .max(100, "Too long, max 100 characters"),

    services: z.array(z.string())
        .min(1, "Select at least one service"),

    budgetUsd: z.number()
    .min(100, "budgetUsd must be at least $100")
    .max(1000000, "budgetUsd must be less than $1,000,000")
    .optional()
    .or(z.nan().transform(() => undefined)),

    projectStartDate: z.string()
        .min(1, "Project start date is required")
        .refine((date) => {
            const today = new Date().toISOString().split('T')[0]
            return date >= today
        }, "Must be today or later"),

    acceptTerms: z.boolean()
        .refine((val) => val === true, "You must accept the terms and conditions"),
});