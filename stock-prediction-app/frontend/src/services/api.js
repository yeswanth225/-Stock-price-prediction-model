/**
 * API Service Module
 *
 * This file handles all HTTP communication with the FastAPI backend.
 * Uses Axios for making HTTP requests with proper error handling.
 */

import axios from 'axios';

// Backend API base URL
// Change this if your backend runs on a different host/port
const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout for model training
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - runs before each request
apiClient.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method.toUpperCase()} request to:`, config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - runs after each response
apiClient.interceptors.response.use(
  (response) => {
    console.log('Response received:', response.status);
    return response;
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      console.error('Server error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network error: No response from server');
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Get basic stock information
 *
 * @param {string} ticker - Stock symbol (e.g., 'AAPL', 'TSLA')
 * @returns {Promise} Promise resolving to stock info
 */
export const getStockInfo = async (ticker) => {
  try {
    const response = await apiClient.get(`/stock/${ticker.toUpperCase()}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.detail ||
      'Failed to fetch stock information. Please check the ticker symbol.'
    );
  }
};

/**
 * Get stock price prediction
 *
 * @param {string} ticker - Stock symbol
 * @param {number} days - Number of days to predict (1, 7, or 30)
 * @returns {Promise} Promise resolving to prediction data
 */
export const predictStockPrice = async (ticker, days) => {
  try {
    const response = await apiClient.post('/predict', {
      ticker: ticker.toUpperCase(),
      days: days,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.detail ||
      'Failed to generate prediction. Please try again.'
    );
  }
};

/**
 * Health check - verify API is running
 *
 * @returns {Promise} Promise resolving to health status
 */
export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend API is not responding');
  }
};

// Export API client for direct use if needed
export default apiClient;
