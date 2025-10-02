import React, { useRef, useState, useEffect } from "react"
import "./divInput.css"

interface DivInputProps {
    placeholder: string;
    onChange: (value: string) => void;
    onKeyPress?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
    value: string 
    fontSize?: string
    fontFamily?: string
    color?: string
    fontWeight?: string
    width?: string
}

const DivInput: React.FC<DivInputProps> = ({ 
    placeholder, 
    onChange,
    onKeyPress,
    value,
    fontSize = '16px',
    fontFamily = 'Arial, sans-serif',
    color = '#333',
    fontWeight = 'normal',
    width = '100%',
}) => {
    const [placeholderInput, setPlaceholderInput] = useState('');
    const divRef = useRef<HTMLDivElement>(null);
    const handleInput = () => {
        if (divRef.current) {
          const content = divRef.current.innerText;
          
          onChange(content); // Update parent state with new content
        }
    };

    useEffect(() => {
        if (divRef.current && value !== divRef.current.innerText) {
          divRef.current.innerText = value || '';
        }

        if (divRef.current) {
            const placeholderLength = placeholder.length;
            const placeholderSize = placeholderLength * parseFloat(fontSize);
        }
    }, [value]);

    return (
        <div
            ref={divRef}
            className="editable-input"
            contentEditable
            onInput={handleInput}
            onKeyPress={onKeyPress}
            data-placeholder={placeholder} // Custom placeholder
            style={{
                fontSize,
                fontFamily,
                color,
                fontWeight,
                width: 'fit-content',
                // minWidth: '120px'
            }}
        />
    )
}

export default DivInput
