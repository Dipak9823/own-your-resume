import React, { useState } from "react";
import { AuthInputField } from "../../common/authInputField";
import AuthPageFrame from "../authPageFrame";
import AuthProviderButtons from "../authProviderButtons";
import "./registrationForm.css";

type RegistrationData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

interface RegistrationFormProps {
  onSubmit: (formData: RegistrationData) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Those passwords do not match.");
      return;
    }

    onSubmit(formData);
    setMessage("Account creation is not connected yet.");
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
            handleOnChange={handleChange}
          />
          <AuthInputField
            inputId="email"
            inputName="email"
            inputPlaceholder="you@example.com"
            inputType="email"
            label="Email address"
            autoComplete="email"
            handleOnChange={handleChange}
          />
          <AuthInputField
            inputId="password"
            inputName="password"
            inputPlaceholder="Create a password"
            inputType="password"
            label="Password"
            autoComplete="new-password"
            handleOnChange={handleChange}
          />
          <AuthInputField
            inputId="confirmPassword"
            inputName="confirmPassword"
            inputPlaceholder="Enter it again"
            inputType="password"
            label="Confirm password"
            autoComplete="new-password"
            handleOnChange={handleChange}
          />
          {message && (
            <p className="auth-form-message" role="alert">
              {message}
            </p>
          )}
          <button className="auth-form-submit" type="submit">
            Create account <span aria-hidden="true">→</span>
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
