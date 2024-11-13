'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const SignUp: React.FC = () => {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<string>('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        console.log('Signing up:', username, email, password, role);
        try {
            const response = await instance.post("/signUp", {
                user_name: username,
                email: email,
                password: password,
                user_type: role,
            });
            setSuccessMessage('Sign up successful!');
            router.push('/pages/signIn');
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                setError(`Error in Sign Up: ${error.response.data.msg}`);
            } else {
                setError('Error in Sign Up: ${error}');
            }
        }
    };

    const handleCloseSnackbar = () => {
        setError('');
        setSuccessMessage('');// Clear the error message when the pop-up is closed
    };

    return (
        <div
            className="flex items-center justify-end h-screen bg-cover bg-center bg-no-repeat px-6 lg:px-20"
            style={{ backgroundImage: "url('https://testingcalcbucket24.s3.us-east-2.amazonaws.com/signup_background.png')" }}
        >
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm bg-white/80 backdrop-blur-md rounded-lg shadow-lg p-8 m-6 mr-10"
            >
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-700">Welcome to Abey!</h2>
                    <h1 className="text-2xl font-bold text-gray-700 mt-2">Sign up</h1>
                    <p className="text-sm text-gray-500 mt-1">Enter your email address</p>
                </div>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Username or email address"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500"
                />

                <label htmlFor="username" className="block text-sm font-bold text-gray-700 mb-2">
                    User name
                </label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="User name"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500"
                />

                <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                    Enter your Password
                </label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500"
                />


                <div className="flex justify-between mb-4">
                    <label className="flex items-center text-sm text-gray-700">
                        <input
                            type="radio"
                            value="buyer"
                            name="role"
                            onChange={(e) => setRole(e.target.value)}
                            required
                            className="mr-2"
                        />
                        Buyer
                    </label>
                    <label className="flex items-center text-sm text-gray-700">
                        <input
                            type="radio"
                            value="seller"
                            name="role"
                            onChange={(e) => setRole(e.target.value)}
                            required
                            className="mr-2"
                        />
                        Seller
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 focus:ring-2 focus:ring-green-300"
                >
                    Sign up
                </button>
            </form>
            {/* Success Snackbar */}
            <Snackbar open={!!successMessage} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
                    {successMessage}
                </MuiAlert>
            </Snackbar>

            {/* Error Snackbar */}
            <Snackbar open={!!error} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
                    {error}
                </MuiAlert>
            </Snackbar>
        </div>
    );
};

export default SignUp;
