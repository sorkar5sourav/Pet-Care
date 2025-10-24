import { useState, useEffect } from "react";
import { useLocation } from "react-router";

const RouteLoader = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 690);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (isLoading) {
    return (
      <div className="flex items-center grow gap-8 justify-center min-h-screen flex-1">
        <span className="loading loading-spinner loading-xl text-primary"></span>{" "}
        <span className="text-5xl">Loading...</span>
      </div>
    );
  }

  return children;
};

export default RouteLoader;
