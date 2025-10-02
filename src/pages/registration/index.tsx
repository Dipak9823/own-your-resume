import React from "react"
import { RegistrationForm } from "../../component/registrationForm"

import './registration.css'

export const Registration: React.FC  = () => {
    const handleRegistration = (formData: { name: string, email: string, password: string, confirmPassword: string }) => {
        console.log('Registration Data:', formData);
        // Add your registration logic here (e.g., API call)
      };

    return (
        <div className="registration">
            <RegistrationForm onSubmit={handleRegistration}/>
        </div>
    )
}