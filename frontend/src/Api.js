import axios from "axios";

const Api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // 🔴 REQUIRED for passport session
});

export default Api;
