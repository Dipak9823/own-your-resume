import React from "react";
import { AuthInputField } from "../../common/authInputField";
import AuthPageFrame from "../authPageFrame";
import AuthProviderButtons from "../authProviderButtons";
import { registrationFormSchema } from "../../validation/auth";
import { useValidatedForm } from "../../validation/useValidatedForm";
import "./registrationForm.css";

type RegistrationData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

interface RegistrationFormProps {
  onSubmit: (formData: RegistrationData) => Promise<void> | void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSubmit,
}) => {
  const form = useValidatedForm(registrationFormSchema, {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await form.submit(onSubmit);
  };

  return (
    <AuthPageFrame mode="register">
      <section className="auth-form-panel">
        <div className="auth-form-heading">
          <p className="auth-form-kicker">Start with the essentials</p>
          <h1>Create your account.</h1>
          <p>Set up your workspace and build a resume that feels like you.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <AuthInputField
            inputId="name"
            inputName="name"
            inputPlaceholder="Your name"
            inputType="text"
            label="Full name"
            autoComplete="name"
            value={form.values.name}
            error={form.getFieldError("name")}
            disabled={form.isSubmitting}
            handleOnChange={(event) => form.setFieldValue("name", event.target.value)}
            handleOnBlur={() => form.validateField("name")}
          />
          <AuthInputField
            inputId="email"
            inputName="email"
            inputPlaceholder="you@example.com"
            inputType="email"
            label="Email address"
            autoComplete="email"
            value={form.values.email}
            error={form.getFieldError("email")}
            disabled={form.isSubmitting}
            handleOnChange={(event) => form.setFieldValue("email", event.target.value)}
            handleOnBlur={() => form.validateField("email")}
          />
          <AuthInputField
            inputId="password"
            inputName="password"
            inputPlaceholder="Create a password"
            inputType="password"
            label="Password"
            autoComplete="new-password"
            value={form.values.password}
            error={form.getFieldError("password")}
            disabled={form.isSubmitting}
            handleOnChange={(event) => form.setFieldValue("password", event.target.value)}
            handleOnBlur={() => form.validateField("password")}
          />
          <AuthInputField
            inputId="confirmPassword"
            inputName="confirmPassword"
            inputPlaceholder="Enter it again"
            inputType="password"
            label="Confirm password"
            autoComplete="new-password"
            value={form.values.confirmPassword}
            error={form.getFieldError("confirmPassword")}
            disabled={form.isSubmitting}
            handleOnChange={(event) => form.setFieldValue("confirmPassword", event.target.value)}
            handleOnBlur={() => form.validateField("confirmPassword")}
          />
          {form.formError && (
            <p className="auth-form-message" role="alert">
              {form.formError}
            </p>
          )}
          <button className="auth-form-submit" type="submit" disabled={form.isSubmitting}>
            {form.isSubmitting ? "Creating account..." : "Create account"} <span aria-hidden="true">→</span>
          </button>
        </form>
        <AuthProviderButtons flow="register" />
        <p className="auth-legal-note">
          By continuing, you agree to use your workspace responsibly.
        </p>
      </section>
    </AuthPageFrame>
  );
};
