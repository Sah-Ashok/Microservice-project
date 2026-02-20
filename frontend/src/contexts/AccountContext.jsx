import { createContext, useContext, useEffect, useState } from "react";
import useApi from "../hooks/useApi";
import { useAuth } from "./AuthContext";

const AccountContext = createContext(null);

export const AccountProvider = ({ children }) => {
  const { isAuth, isLoading: authLoading } = useAuth();
  const { request } = useApi();

  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuth) {
      setAccount(null);
      setLoading(false);
      return;
    }

    const fetchAccount = async () => {
      const result = await request(
        "http://localhost:4001/api/accounts/me",
        { method: "GET" }
      );

      if (result && result.success) {
        setAccount(result.data.account);
      } else {
        setAccount(null);
      }

      setLoading(false);
    };

    fetchAccount();
  }, [isAuth, authLoading]);

  return (
    <AccountContext.Provider
      value={{
        account,
        loading,
        setAccount, 
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};


export const useAccount = () => {
  return useContext(AccountContext);
};
