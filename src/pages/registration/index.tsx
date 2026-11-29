import React from "react";
import { RegistrationForm } from "../../component/registrationForm";

import "./registration.css";

export const Registration: React.FC<{
  onSubmit: (formData: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => Promise<void>;
}> = ({ onSubmit }) => {
  return (
    <div className="registration">
      <RegistrationForm onSubmit={onSubmit} />
    </div>
  );
};
