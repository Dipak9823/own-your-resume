import React, { useState } from "react";
import { AuthInputField } from "../../common/authInputField";
import AuthPageFrame from "../authPageFrame";
import AuthProviderButtons from "../authProviderButtons";
import "./loginForm.css";

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit(email, password);
    setMessage("Email sign-in is not connected yet.");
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
            handleOnChange={(event) => setEmail(event.target.value)}
          />
          <AuthInputField
            inputId="password"
            inputName="password"
            inputPlaceholder="Enter your password"
            inputType="password"
            label="Password"
            autoComplete="current-password"
            handleOnChange={(event) => setPassword(event.target.value)}
          />
          <label className="auth-remember-option">
            <input type="checkbox" />
            Keep me signed in
          </label>
          <button className="auth-form-submit" type="submit">
            Sign in <span aria-hidden="true">→</span>
          </button>
          {message && (
            <p className="auth-form-message" role="status">
              {message}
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
