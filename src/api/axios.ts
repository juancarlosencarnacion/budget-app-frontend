import axios from "axios";

import { useAuthStore } from "../store/auth.store";

export const api = axios.create({
  baseURL: "https://87vnmxzg-8080.use2.devtunnels.ms",
  // baseURL: "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
