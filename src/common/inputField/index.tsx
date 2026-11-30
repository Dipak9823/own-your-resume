import React, { useState, useRef, useEffect } from "react";
import './inputField.css'

interface InputFieldProps {
    type: string;
    name: string;
    value?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    width?: string;
    maxLength?: number;
}

const InputField: React.FC<InputFieldProps> = ({
    type,
    name,
    value,
    onChange,
    placeholder,
    width,
    maxLength,
}) => {
    const [isFocused, setIsFocused] = useState(false)
    const spanRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (spanRef.current) {
          spanRef.current.style.visibility = 'visible';
        }
    }, [value]);
    
    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    return (
        <div className={`input-container ${isFocused ? 'focused': ''}`}>
            <input 
                className="custom-input"
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                maxLength={maxLength}
                onFocus={handleFocus}
                onBlur={handleBlur}
            />
        </div>
    )
}

export default InputField
