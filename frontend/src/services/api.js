import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:9090',
});

// Add an interceptor to inject a token
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const getItems = (categoryId = null) => {
    const url = categoryId ? `/categories/${categoryId}/items` : '/items';
    return api.get(url);
};

export const getCategories = () => api.get('/categories');

export const login = (credentials) => api.post('/users/login', credentials);
export const register = (userData) => api.post('/users/register', userData);

export const getCart = (userId) => api.get(`/users/${userId}/cart`);
export const addToCart = (userId, request) => api.post(`/users/${userId}/cart/items`, request);
export const removeCartItem = (userId, cartItemId) => api.delete(`/users/${userId}/cart/items/${cartItemId}`);

export const placeOrder = (userId, request) => api.post(`/users/${userId}/orders`, request);
export const getOrders = (userId) => api.get(`/users/${userId}/orders`);

export default api;
