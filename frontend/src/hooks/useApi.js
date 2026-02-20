import { useState } from "react";

const useApi = () => {
  const [loading, setLoading] = useState(false);

  const request = async (url, options = {}) => {
    setLoading(true);

    try {
      const response = await fetch(`${url}`, {
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(options.headers || {}),
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || "Request failed",
        };
      }

      return {
        success: true,
        data,
      };
    } catch (err) {
      return {
        success: false,
        error: "Unable to connect to server",
      };
    } finally {
      setLoading(false);
    }
  };

  return { request, loading };
};

export default useApi;
