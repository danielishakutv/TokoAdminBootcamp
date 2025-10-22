import axios from "axios";
import API_URL from "./api";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Enable cookies for all requests
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
