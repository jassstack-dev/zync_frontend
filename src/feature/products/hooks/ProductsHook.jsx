import { useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { filterApi, productApi } from "../apis/productApis";

export const productHook = () => {
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [currentPage, setcurrentPage] = useState(1);
  const [totalProduct, setTotalProduct] = useState(0);

  const limit = 20;

  const {
  data,
  isLoading,
  error,
  isError,
  isFetching,
  isPlaceholderData
} = useQuery({
  queryKey: ["products", limit, currentPage],
  queryFn: () => filterApi(limit, currentPage),
  staleTime: 100000,
  placeholderData: true
});

  const products = data?.product ?? [];
  console.log(products);

  const productApiFetching = async () => {
    try {
      const response = await productApi();
      console.log(response);
      setTotalProduct(response.total_product);
    } catch (error) {
      console.log("error in the product fetchung api", error);
    }
  };

  useEffect(() => {
    productApiFetching();
  }, []);

  const totalPage = Math.ceil(totalProduct / limit);
  console.log(totalPage);

  return {
    totalPage,
    products,
    data,
    isLoading,
    error,
    isError,
    isFetching,
    currentPage,
    setcurrentPage,
    isLoadingData,
    setIsLoadingData,
  };
};
