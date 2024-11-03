'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const SignUp: React.FC = () => {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<string>(''); // State for radio button selection

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        console.log('Signing up:', username, email, password, role);
        try {
            const response = await fetch("https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse/signUp", {
                method: "POST",
                body: JSON.stringify({
                    "user_name": username,
                    "email": email,
                    "password": password,
                    "user_type": "role"
                }),
                headers: {
                    "Content-Type": "application/json",
                    "Host": "http://localhost:3000",
                },
            });
            console.log('Sign up response:', response);

        } catch (error) {
            console.error('Error signing up:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
            />
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
            />
            <div>
                <label>
                    <input
                        type="radio"
                        value="buyer"
                        name="role"
                        onChange={(e) => setRole(e.target.value)} // Update state on change
                        required
                    />
                    Buyer
                </label>
                <label>
                    <input
                        type="radio"
                        value="seller"
                        name="role"
                        onChange={(e) => setRole(e.target.value)} // Update state on change
                        required
                    />
                    Seller
                </label>
            </div>
            <button type="submit">Sign Up</button>
        </form>
    );
};

export default SignUp;
