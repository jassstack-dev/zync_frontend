import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://zynq-backend.onrender.com",
    withCredentials:true
})