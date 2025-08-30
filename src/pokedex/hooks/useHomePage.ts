import { useState } from "react";
import { useSearchParams } from "react-router";

export const useHomePage = () => {
  const [isPageChanging, setIsPageChanging] = useState(false);
  const [searchParams] = useSearchParams();
  const page = +(searchParams.get("page") || 1);

  return {
    page,
    isPageChanging,
    setIsPageChanging,
  };
};
