// src/services/apiService.ts
import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

// Interceptor to add authorization header to each request
instance.interceptors.request.use((config) => {
    // Ensure the token is fetched from a secure environment variable
    const authToken = process.env.NEXT_PUBLIC_AUTH_TOKEN;
    if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Fetch all items with authorization
export const fetchAllItems = async () => 
    {
    try {
        console.log("Start fetching")
        const response = await instance.get('/seller/reviewItems');
        console.log("Fetch complete",response)
        return response.data;
        
    } catch (error) {
        console.error('Error fetching all items:', error);
        throw error;  // Re-throwing error for handling in the caller function
    }
};
