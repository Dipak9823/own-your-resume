import React from "react";

export type AuthInputFieldProps = {
  inputId?: string;
  inputName: string;
  inputType: string;
  inputPlaceholder: string;
  label: string;
  handleOnChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
};

export const AuthInputField: React.FC<AuthInputFieldProps> = ({
  inputId,
  inputName,
  inputType,
  inputPlaceholder,
  label,
  handleOnChange,
  autoComplete,
}) => {
  const resolvedInputId = inputId ?? inputName;

  return (
    <div className="auth-input-container">
      <label className="auth-field-label" htmlFor={resolvedInputId}>
        {label}
      </label>
      <input
        id={resolvedInputId}
        name={inputName}
        type={inputType}
        placeholder={inputPlaceholder}
        autoComplete={autoComplete}
        onChange={handleOnChange}
        required
      />
    </div>
  );
};
