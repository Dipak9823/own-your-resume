import React, { useId, useRef, useState, useEffect } from "react";
import { z } from "zod";
import "./divInput.css";

interface DivInputProps {
  placeholder: string;
  onChange: (value: string) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  value: string;
  fontSize?: string;
  labelFontSize?: string;
  fontFamily?: string;
  color?: string;
  fontWeight?: string;
  width?: string;
  label?: string;
  subLabel?: string;
  hideBorder?: boolean;
  maxLength?: number;
  validationSchema?: z.ZodType<string>;
}

const DivInput: React.FC<DivInputProps> = ({
  placeholder,
  onChange,
  onKeyPress,
  value,
  fontSize = "16px",
  labelFontSize = "13px",
  fontFamily = "Arial, sans-serif",
  color = "#333",
  fontWeight = "normal",
  width = "100%",
  label,
  subLabel,
  hideBorder = false,
  maxLength,
  validationSchema,
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const errorId = `${generatedId}-error`;
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");

  const validate = (content: string) => {
    const result = validationSchema?.safeParse(content);
    const message = result && !result.success
      ? result.error.issues[0]?.message ?? "Invalid value."
      : maxLength !== undefined && content.length > maxLength
        ? `Use ${maxLength} characters or fewer.`
        : "";
    setError(message);
    return message;
  };

  const getContent = () => {
    const element = divRef.current;
    return (element?.innerText || element?.textContent || "").trim();
  };

  const handleInput = () => {
    if (divRef.current) {
      const content = getContent();

      if (content === "") {
        divRef.current.innerText = "";
      }

      validate(content);
      onChange(content);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validate(getContent());
  };

  useEffect(() => {
    if (divRef.current && value !== divRef.current.innerText) {
      divRef.current.innerText = value || "";
      if (!value) {
        divRef.current.innerText = ""; // keep really empty when cleared
      }
    }
  }, [value]);

  return (
    <div className="field-shell" style={{ width }}>
      {label && (
        <div className="field-label-wrap">
          <label
            className="field-label"
            style={{
              fontSize: labelFontSize,
              fontWeight,
              color,
              fontFamily,
            }}
          >
            {label}
          </label>
          {subLabel && (
            <span
              className="field-sub-label"
              style={{
                fontSize: "11px",
                color: color,
                fontFamily,
              }}
            >
              ({subLabel})
            </span>
          )}
        </div>
      )}
      <div
        ref={divRef}
        contentEditable
        onInput={handleInput}
        onBlur={handleBlur}
        onKeyPress={onKeyPress}
        data-placeholder={placeholder}
        className={`editable-input ${hideBorder ? "no-border" : ""}`}
        role="textbox"
        aria-label={label || placeholder || "Resume field"}
        aria-multiline="true"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        style={{
          fontSize,
          fontFamily,
          color,
          fontWeight,
          width: "100%",
          outline: "none",
        }}
      />
      {error && (
        <span className="editable-input-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default DivInput;
