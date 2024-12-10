import axios from 'axios';

const baseURL = 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse/';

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
export const post = (url: string, data: Record<string, any>) => apiService.post(url, data).then((res) => res.data);
export const put = async (url: string, data: Record<string, any>) => {
    try {
        const authToken = localStorage.getItem('token');
        const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
        console.log(headers);
        const response = await apiService.put(url, data, { headers, });
        return response.data;
    } catch (error) {
        console.log(error)
        return Promise.reject(error);
    }
};
export const deleteRequest = (endpoint: string) => {
    const authToken = localStorage.getItem('token');
    const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
    return fetch(baseURL + endpoint, { method: "DELETE", headers }).then((res) => res.json());
};

export default {
    get,
    post,
    put, // Export the put function
    deleteRequest // Export the delete function as delete
};
