import React, { useRef, useState, useEffect } from "react";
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
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const handleInput = () => {
    if (divRef.current) {
      let content = divRef.current.innerText.trim();

      if (content === "") {
        // reset to empty so :empty CSS works
        divRef.current.innerText = "";
      }

      onChange(content); // notify parent
    }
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
        onKeyPress={onKeyPress}
        data-placeholder={placeholder}
        className={`editable-input ${hideBorder ? "no-border" : ""}`}
        style={{
          fontSize,
          fontFamily,
          color,
          fontWeight,
          width: "100%",
          outline: "none",
        }}
      />
    </div>
  );
};

export default DivInput;
