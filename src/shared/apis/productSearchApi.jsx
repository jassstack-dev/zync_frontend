import { axiosInstance } from "../../services/axiosInstance";

export const searchApi = async (filter = {}) => {
  try {
    const response = await axiosInstance.get("/api/products/filter", {
      params: filter
    });

    return response.data;

  } catch (error) {
    if (error.response?.status === 400) {
      return error.response.data;
    }

    console.error("Filter API error:", error);
    throw error;
  }
};