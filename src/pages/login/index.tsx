import React from 'react'
import './login.css'
import { LoginForm } from '../../component/loginForm'

export const Login: React.FC = () => {
    const handleLogin = (email: string, password: string) => {

    }
    return (
        <div className='login'> 
            <LoginForm  onSubmit={handleLogin} />
        </div>
    )
}
