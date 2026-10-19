import * as SecureStore from "expo-secure-store";
import { createContext, useContext, useEffect, useState } from "react";

import { backendURL } from "../../constants/backendURL";

const ApiContext = createContext();

export const useApi = () => useContext(ApiContext);

export const ApiProvider = ({ children }) => {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUserData = async () => {
    try {
      const token = await SecureStore.getItemAsync("token");

      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch(`${backendURL}/api/getUserData`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }
      const data = await response.json();
      setUser(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // 🚀 Just added setUser to the exported values!
  return (
    <ApiContext.Provider value={{ user, setUser, loading, error, fetchUserData }}>
      {children}
    </ApiContext.Provider>
  );
};
