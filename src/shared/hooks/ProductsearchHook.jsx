import { useEffect, useRef, useState } from "react";
import { searchApi } from "../apis/productSearchApi";
import { useQuery } from "@tanstack/react-query";

const productSearchHook = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const [search, setSearch] = useState("");

  const [debouncing, setDebouncing] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncing(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  const {
    data = null,
    isLoading,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["productFilter", debouncing],
    queryFn: () => searchApi({ search: debouncing }),
    enabled: Boolean(debouncing),
  });

  console.log(data);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return {
    isOpen,
    setIsOpen,
    containerRef,
    inputRef,
    search,
    setSearch,
    debouncing,
    data,
    isLoading,
    error,
    isFetching,
  };
};

export default productSearchHook;