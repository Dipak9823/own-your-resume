import React from "react"
import './authInputField.css'

export type AuthInputFieldProps = {
    inputId?: string
    inputName: string
    inputType: string
    inputPlaceholder: string
    handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const AuthInputField: React.FC<AuthInputFieldProps> = ({ inputId, inputName, inputType, inputPlaceholder, handleOnChange }) => {
    return (
        <div className="input-container">
            <input id={inputId} name={inputName} type={inputType} placeholder={inputPlaceholder} onChange={handleOnChange} />
        </div>
    )
}