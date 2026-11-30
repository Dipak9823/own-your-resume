import React from "react";

export type AuthInputFieldProps = {
  inputId?: string;
  inputName: string;
  inputType: string;
  inputPlaceholder: string;
  label: string;
  value: string;
  error?: string;
  disabled?: boolean;
  handleOnChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleOnBlur: () => void;
  autoComplete?: string;
};

export const AuthInputField: React.FC<AuthInputFieldProps> = ({
  inputId,
  inputName,
  inputType,
  inputPlaceholder,
  label,
  value,
  error,
  disabled = false,
  handleOnChange,
  handleOnBlur,
  autoComplete,
}) => {
  const resolvedInputId = inputId ?? inputName;
  const errorId = `${resolvedInputId}-error`;

  return (
    <div className="auth-input-container">
      <label className="auth-field-label" htmlFor={resolvedInputId}>
        {label}
      </label>
      <input
        id={resolvedInputId}
        name={inputName}
        type={inputType}
        value={value}
        placeholder={inputPlaceholder}
        autoComplete={autoComplete}
        onChange={handleOnChange}
        onBlur={handleOnBlur}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required
      />
      {error && (
        <p className="auth-field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
