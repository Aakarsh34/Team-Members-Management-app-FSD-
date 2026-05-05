import axios from "axios";

export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:5050";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
});

export const uploadUrl = (filename) => `${API_BASE_URL}/uploads/${filename}`;

export default api;
