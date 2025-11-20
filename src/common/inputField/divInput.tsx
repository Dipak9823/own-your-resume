import React, { useRef, useState, useEffect } from "react";
import "./divInput.css";

interface DivInputProps {
  placeholder: string;
  onChange: (value: string) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  value: string;
  fontSize?: string;
  fontFamily?: string;
  color?: string;
  fontWeight?: string;
  width?: string;
}

const DivInput: React.FC<DivInputProps> = ({
  placeholder,
  onChange,
  onKeyPress,
  value,
  fontSize = "16px",
  fontFamily = "Arial, sans-serif",
  color = "#333",
  fontWeight = "normal",
  width = "100%",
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
    <div
      ref={divRef}
      contentEditable
      onInput={handleInput}
      onKeyPress={onKeyPress}
      data-placeholder={placeholder}
      className="editable-input"
      style={{
        fontSize,
        fontFamily,
        color,
        fontWeight,
        width,
        outline: "none",
        minHeight: "1.2em", // so it doesn't collapse when empty
      }}
    />
  );
};

export default DivInput;
