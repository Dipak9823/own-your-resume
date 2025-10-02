import React, { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { AuthInputField } from "../../common/authInputField"

import './loginForm.css'

interface LoginFormProps {
    onSubmit: (email: string, password: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword]= useState<string>('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSubmit(email, password)
    }
    return (
        <div className="login-form-container">
            <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <AuthInputField 
                    inputId= "email"
                    inputName= "email"
                    inputPlaceholder= "Enter your Email"
                    inputType= "email"
                    handleOnChange= {(e) => setEmail(e.target.value)}
                />

                <AuthInputField 
                    inputId= "password"
                    inputName= "password"
                    inputPlaceholder= "Enter your Password"
                    inputType= "password"
                    handleOnChange= {(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </div>
        </form>
        <div className="oauth-buttons">
          <button className="oauth-btn google-btn">
            <FontAwesomeIcon icon={["fab", "google"]} /> Continue with Google
          </button>
          <button className="oauth-btn facebook-btn">
            <FontAwesomeIcon icon={["fab", "facebook"]} /> Continue with Facebook
          </button>
        </div>
        </div>
    )
}