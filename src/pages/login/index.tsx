import React from 'react'
import './login.css'
import { LoginForm } from '../../component/loginForm'

export const Login: React.FC<{ onSubmit: (email: string, password: string) => Promise<void> }> = ({ onSubmit }) => {
    return (
        <div className='login'> 
            <LoginForm onSubmit={onSubmit} />
        </div>
    )
}
