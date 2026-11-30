import React from "react";
import { AuthInputField } from "../../common/authInputField";
import AuthPageFrame from "../authPageFrame";
import AuthProviderButtons from "../authProviderButtons";
import { loginFormSchema } from "../../validation/auth";
import { useValidatedForm } from "../../validation/useValidatedForm";
import "./loginForm.css";

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void> | void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  const form = useValidatedForm(loginFormSchema, { email: "", password: "" });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await form.submit((values) => onSubmit(values.email, values.password));
  };

  return (
    <AuthPageFrame mode="login">
      <section className="auth-form-panel">
        <div className="auth-form-heading">
          <p className="auth-form-kicker">Your workspace</p>
          <h1>Welcome back.</h1>
          <p>Sign in to keep shaping your resume.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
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
            inputPlaceholder="Enter your password"
            inputType="password"
            label="Password"
            autoComplete="current-password"
            value={form.values.password}
            error={form.getFieldError("password")}
            disabled={form.isSubmitting}
            handleOnChange={(event) => form.setFieldValue("password", event.target.value)}
            handleOnBlur={() => form.validateField("password")}
          />
          <label className="auth-remember-option">
            <input type="checkbox" />
            Keep me signed in
          </label>
          <button className="auth-form-submit" type="submit" disabled={form.isSubmitting}>
            {form.isSubmitting ? "Signing in..." : "Sign in"} <span aria-hidden="true">→</span>
          </button>
          {form.formError && (
            <p className="auth-form-message" role="alert">
              {form.formError}
            </p>
          )}
        </form>
        <AuthProviderButtons flow="login" />
        <p className="auth-legal-note">
          Your resume workspace is private to you.
        </p>
      </section>
    </AuthPageFrame>
  );
};
