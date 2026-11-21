import React from "react";
import { RegistrationForm } from "../../component/registrationForm";

import "./registration.css";

export const Registration: React.FC = () => {
  const handleRegistration = (formData: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    void formData;
  };

  return (
    <div className="registration">
      <RegistrationForm onSubmit={handleRegistration} />
    </div>
  );
};
