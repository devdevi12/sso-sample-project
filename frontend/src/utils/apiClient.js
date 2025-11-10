import axios from "axios";

// Axios instance for making API calls to backend
const apiClient = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
