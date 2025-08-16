import { describe, it, expect } from "vitest";
import { onboardingSchema } from "../src/lib/validationSchema";

describe("onboardSchema", () => {
  it("should pass with valid data", () => {
    const payload = {
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      companyName: "Analytical Engines Ltd",
      services: ["UI/UX", "Web Dev"],
      budgetUsd: 5000,
      projectStartDate: "2099-12-01",
      acceptTerms: true,
    };

    const result = onboardingSchema.safeParse(payload);
    expect(result.success).toBe(true);
  });

  it("should fail if services are missing", () => {
    const payload = {
      fullName: "Ada Lovelace",
      email: "ada@example.com",
      companyName: "Analytical Engines Ltd",
      services: [],
      budgetUsd: 5000,
      projectStartDate: "2099-12-01",
      acceptTerms: true,
    };

    const result = onboardingSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });

  it("should fail if date is in the past", () => {
    const payload = {
      fullName: "Alan Turing",
      email: "alan@example.com",
      companyName: "Bombe Machines",
      services: ["Branding"],
      budgetUsd: 10000,
      projectStartDate: "2000-01-01",
      acceptTerms: true,
    };

    const result = onboardingSchema.safeParse(payload);
    expect(result.success).toBe(false);
  });
});
