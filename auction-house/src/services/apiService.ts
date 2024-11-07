import axios from 'axios';

const baseURL = 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse';

const apiService = axios.create({ baseURL });

apiService.interceptors.request.use(
    (config) => {
        const authToken = localStorage.getItem('token');
        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const get = (url: string) => apiService.get(url).then((res) => res.data);
export const post = (url: string, data: any) => apiService.post(url, data).then((res) => res.data);
export const put = (url: string, data: any) => apiService.put(url, data).then((res) => res.data);

export default {
    get,
    post,
    put
};

