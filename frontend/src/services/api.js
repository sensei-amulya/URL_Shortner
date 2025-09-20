import axios from "axios";

const API_BASE_URL = "http://localhost:8002";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const urlService = {
  // Create short URL
  createShortUrl: async (originalUrl) => {
    try {
      const response = await api.post("/url", { url: originalUrl });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get analytics
  getAnalytics: async (shortId) => {
    try {
      const response = await api.get(`/url/analytics/${shortId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get full short URL
  getShortUrl: (shortId) => `${API_BASE_URL}/${shortId}`,
};

export default api;
