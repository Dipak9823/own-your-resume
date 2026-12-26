import { describe, expect, it } from "vitest";
import { loginFormSchema, registrationFormSchema } from "../src/validation/auth";
import { resumeFieldSchemas, validateResumeDateRange } from "../src/validation/resume";

describe("frontend form validation", () => {
  it("normalizes valid login email and rejects invalid email", () => {
    expect(loginFormSchema.parse({ email: " ADA@EXAMPLE.COM ", password: "secure-pass" }).email)
      .toBe("ada@example.com");
    expect(loginFormSchema.safeParse({ email: "bad", password: "secure-pass" }).success).toBe(false);
  });

  it("requires matching registration passwords", () => {
    const base = { name: "Ada", email: "ada@example.com", password: "secure-pass" };
    expect(registrationFormSchema.safeParse({ ...base, confirmPassword: "secure-pass" }).success).toBe(true);
    expect(registrationFormSchema.safeParse({ ...base, confirmPassword: "different" }).success).toBe(false);
  });

  it("validates contact fields and resume date ranges", () => {
    expect(resumeFieldSchemas.contactEmail.safeParse("ada@example.com").success).toBe(true);
    expect(resumeFieldSchemas.linkedIn.safeParse("linkedin.com/in/ada").success).toBe(true);
    expect(resumeFieldSchemas.phone.safeParse("+1 (555) 123-4567").success).toBe(true);
    expect(validateResumeDateRange({ startMonth: "May", startYear: "2024", endMonth: "April", endYear: "2024" }))
      .toBe("End date must be after the start date.");
    expect(validateResumeDateRange({ startMonth: "Jan", startYear: "2024", endMonth: "Present", endYear: "2024" })).toBe("");
  });
});
