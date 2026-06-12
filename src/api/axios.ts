import axios from 'axios';
import { tokenManager } from '../auth/tokenManger';

// Create a custom axios instance
const api = axios.create();

// Add a request interceptor to attach the auth token
api.interceptors.request.use(
    (config) => {
        // Use the in-memory token manager to fetch the token
        const token = tokenManager.get();
        
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle 401s (Unauthorized)
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            console.error("Unauthorized! Token may be expired.");
            tokenManager.clear();
        }
        return Promise.reject(error);
    }
);

export default api;
