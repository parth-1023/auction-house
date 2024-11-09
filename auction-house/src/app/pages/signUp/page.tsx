'use client';
import React, { useState } from 'react';
import axios from 'axios';
import './signUp.css';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const SignUp: React.FC = () => {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        console.log('Signing up:', username, email, password, role);
        try {
            const response = await instance.post("/signUp",
                {
                    "user_name": username,
                    "email": email,
                    "password": password,
                    "user_type": role
                },
            );
            alert('Sign up successful!');
            console.log('Sign up response:', response);

        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                alert(`Error in Sign Up: ${error.response.data.msg}`);
            } else {
                console.error('Error in Sign Up:', error);
            }
        }
    };

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit} className="signup-form">
                <div className="form-header">
                    <h2 className="welcome-text">Welcome to Abey!</h2>
                    <h1 className="signup-title">Sign up</h1>
                    <p className="email-instruction">Enter your email address</p>
                </div>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Username or email address"
                    required
                />

                <label htmlFor="username">User name</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="User name"
                    required
                />

                <label htmlFor="password">Enter your Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                />

                <label htmlFor="passwordConfirm">Confirm your Password</label>
                <input
                    type="password"
                    placeholder="Password"
                    required
                />

                <div className="radio-group">
                    <label>
                        <input
                            type="radio"
                            value="buyer"
                            name="role"
                            onChange={(e) => setRole(e.target.value)}
                            required
                        />
                        Buyer
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="seller"
                            name="role"
                            onChange={(e) => setRole(e.target.value)}
                            required
                        />
                        Seller
                    </label>
                </div>

                <button type="submit">Sign up</button>
            </form>
        </div>
    );
};

export default SignUp;
