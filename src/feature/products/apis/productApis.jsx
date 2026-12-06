import { axiosInstance } from "../../../services/axiosInstance";


export const productApi = async (limit, page) => {
  try {
    const skip = (page - 1) * limit;

    const response = await axiosInstance.get(
      `/api/products?limit=${limit}&skip=${skip}`
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const filterApi = async (limit, page, category) => {
  try {
    const response = await axiosInstance.get(`/api/products/filter?limit=${limit}&page=${page}${
        category !== "all" ? `&category=${category}` : ""
      }`);

    return response.data;

  } catch (error) {
    if (error.response?.status === 400) {
      return error.response.data;
    }

    console.error("Filter API error:", error);
    throw error;
  }
};


