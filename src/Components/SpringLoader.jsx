import React, { useState, useEffect, useCallback } from "react";
import { useSpring, animated } from "@react-spring/web";
import { Loader, CheckCircle } from "lucide-react";
import { useLocation } from "react-router";
const SpringLoader = ({ targetPercent, children }) => {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState("loading");
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  // Spring animation hook
  const props = useSpring({
    width: `${percent}%`,
    backgroundColor: status === "complete" ? "#10b981" : "#3b82f6", // emerald-500 or blue-500
    config: {
      tension: 150, // Makes the animation feel fast and responsive
      friction: 25, // A low friction keeps the motion smooth
    },
  });

  const startLoading = useCallback(() => {
    setStatus("loading");
    setPercent(0);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 7 + 1;
      if (current >= targetPercent) {
        current = targetPercent;
        clearInterval(interval);
        setTimeout(() => {
          setStatus("complete");
        }, 50);
      }
      setPercent(Math.min(current, targetPercent));
    }, 15);

    return () => clearInterval(interval);
  }, [targetPercent]);

  useEffect(() => {
    setIsLoading(true);
    startLoading();

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 690);

    return () => clearTimeout(timer);
  }, [location.pathname, startLoading]);

  if (isLoading) {
    return (
      <div className="flex items-center grow justify-center flex-1">
        <div className="w-full max-w-xl mx-auto p-4 bg-gray-50 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              {status === "loading" ? (
                <Loader className="w-5 h-5 mr-2 animate-spin text-blue-500" />
              ) : (
                <CheckCircle className="w-5 h-5 mr-2 text-emerald-500" />
              )}
              Loading...
            </h3>
            <span
              className={`font-mono text-lg ${
                status === "loading" ? "text-blue-500" : "text-emerald-500"
              }`}
            >
              {Math.round(percent)}%
            </span>
          </div>
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <animated.div
              style={props}
              className="h-full rounded-full transition-colors duration-100"
            />
          </div>
        </div>
      </div>
    );
  }

  return children;
};
export default SpringLoader;
