import axios from 'axios';

const baseURL = 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse';

const apiService = axios.create({ baseURL });

apiService.interceptors.request.use(
    (config) => {
        // const authToken = localStorage.getItem('token');
        const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNhcGFuZGVAd3BpLmVkdSIsImlhdCI6MTczMDc0NDQ3MH0.3h_JtQYKi3KeZGCQCcX4UG1r9U97BMMghSPJj5ENB1Y";
        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const get = (url: string) => apiService.get(url).then((res) => res.data);
export const post = (url: string, data: any) => apiService.post(url, data).then((res) => res.data);

export default {
    get,
    post,
};

