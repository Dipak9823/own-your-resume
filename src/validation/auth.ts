import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address.")
  .max(254, "Email address must be 254 characters or fewer.")
  .transform((email) => email.toLowerCase());

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(128, "Password must be 128 characters or fewer.")
  .refine(
    (password) => new TextEncoder().encode(password).length <= 72,
    "Password must not exceed 72 UTF-8 bytes.",
  );

export const loginFormSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
  })
  .strict();

export const registrationFormSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name.").max(100),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .strict()
  .refine((value) => value.password === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export type LoginFormValues = z.input<typeof loginFormSchema>;
export type RegistrationFormValues = z.input<typeof registrationFormSchema>;
