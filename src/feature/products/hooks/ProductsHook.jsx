import { useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { filterApi, productApi } from "../apis/productApis";

export const productHook = () => {
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [currentPage, setcurrentPage] = useState(1);
  const [totalProduct, setTotalProduct] = useState(0);
  const [apiProducts, setapiProducts] = useState([])
   const [selectCategory, setSelectCategory] = useState('all')
  console.log(selectCategory)

  

  const limit = 20;

  const {
  data,
  isLoading,
  error,
  isError,
  isFetching,
  isPlaceholderData
} = useQuery({
  queryKey: ["products", limit, currentPage, selectCategory],
  queryFn: () => filterApi(limit, currentPage, selectCategory),
  staleTime: 100000
});

  const products = data?.product ?? [];
  

  const productApiFetching = async () => {
    try {
      const response = await productApi();
    
      setTotalProduct(response.total_product);
      setapiProducts(response.products)

    } catch (error) {
      console.log("error in the product fetchung api", error);
    }
  };

  useEffect(() => {
    productApiFetching();
  }, []);

  const totalPage = Math.ceil(totalProduct / limit);


  const productcategory = apiProducts.map((val)=>{
    return val.category
  })

  const uniqueCategories = ['all',  ...new Set(productcategory)];
  console.log(uniqueCategories)

  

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
    uniqueCategories,
    selectCategory, setSelectCategory
  };
};
