import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getProducts = async (filters = {}) => {
  const params = {};

  if (filters.category && filters.category !== 'all') {
    params.category = filters.category;
  }
  if (filters.country && filters.country !== 'all') {
    params.country = filters.country;
  }
  if (filters.stock && filters.stock !== 'all') {
    params.stock = filters.stock;
  }
  if (filters.search && filters.search.trim()) {
    params.search = filters.search.trim();
  }
  if (filters.sortBy && filters.sortBy !== 'default') {
    params.sortBy = filters.sortBy;
  }

  const response = await apiClient.get('/products', { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (newProductData) => {
  const response = await apiClient.post('/products', newProductData);
  return response.data;
};

export const updateProduct = async (id, updatedProductData) => {
  const response = await apiClient.put(`/products/${id}`, updatedProductData);
  return response.data;
};

export const patchProduct = async (id, partialData) => {
  const response = await apiClient.patch(`/products/${id}`, partialData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await apiClient.delete(`/products/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await apiClient.get('/categories');
  return response.data;
};

export const getCountries = async () => {
  const response = await apiClient.get('/countries');
  return response.data;
};

const productsApi = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct,
  getCategories,
  getCountries
};

export default productsApi;
