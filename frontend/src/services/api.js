import axios from "axios";

const api = axios.create({
  baseURL: "https://inventory-management-system-x663.onrender.com/api"
});

export default api;