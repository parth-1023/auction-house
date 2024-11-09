'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import './signIn.css';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const SignUp: React.FC = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<string>('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        console.log('Signing up:', email, password, role);
        try {
            const response = await instance.post(`/${role}/login`, {
                email: email,
                password: password
            });
            const token = response.data.token.split(' ').pop();
            localStorage.setItem('token', token);
            console.log('Sign In response:', response);
            router.push('/pages/sellerPage'); // Replace '/newPage' with the path you want to redirect to
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                setError(`Error signing In: ${error.response.data.msg}`);
            } else {
                console.error('Error signing In:', error);
                setError('An unknown error occurred.');
            }
        }
    };

    const handleClose = () => {
        setError(''); // Clear the error message when the pop-up is closed
    };

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit} className="signup-form">
                <div className="form-header">
                    <h2 className="welcome-text">Welcome to Abey!</h2>
                    <h1 className="signup-title">Sign In</h1>
                    <p className="email-instruction">Enter your email address</p>
                </div>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Username or email address"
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

                <button type="submit">Sign In</button>
            </form>

            {/* Error pop-up */}
            <Snackbar open={!!error} autoHideDuration={6000} onClose={handleClose}>
                <MuiAlert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
                    {error}
                </MuiAlert>
            </Snackbar>
        </div>
    );
};

export default SignUp;
