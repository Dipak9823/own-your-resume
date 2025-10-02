import React, { useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { AuthInputField } from "../../common/authInputField";

import './registrationForm.css'

type registrationData = {
    name: string
    email: string
    password: string
    confirmPassword: string 
}

interface RegistrationFormProps {
    onSubmit: (formatData: registrationData) => void
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
          ...formData,
          [name]: value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    
        if (formData.password !== formData.confirmPassword) {
          alert("Passwords don't match!");
          return;
        }
    
        onSubmit(formData);
    };

    return (
        <div className="registration-form-container">
            <h1>Registration</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <AuthInputField
                    inputId= "name"
                    inputName= "name"
                    inputPlaceholder= "Enter your Name"
                    inputType= "name"
                    handleOnChange= {handleChange}
                />

                <AuthInputField
                    inputId= "email"
                    inputName= "email"
                    inputPlaceholder= "Enter your Email"
                    inputType= "email"
                    handleOnChange= {handleChange}
                />

                <AuthInputField 
                    inputId= "password"
                    inputName= "password"
                    inputPlaceholder= "Enter your Password"
                    inputType= "password"
                    handleOnChange= {handleChange}
                />

                <AuthInputField
                    inputId= "confirmPassword"
                    inputName= "confirmPassword"
                    inputPlaceholder= "Confirm Your Password"
                    inputType= "password"
                    handleOnChange= {handleChange}
                />

                <button type="submit">Register</button>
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
