
import { createContext, useContext, useEffect, useState } from "react";
import useApi from "../hooks/useApi";
const AuthContext = createContext(null);

export const AuthProvider = ({children})=>{
  const {request} = useApi();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(()=>{
    const checkAuth = async ()=>{
      const result = await request("http://localhost:4002/api/me",
        {method: "GET"}
      );

      if(result.success){
        setUser(result.data.user);
      }else{
        setUser(null);
      }
      setIsLoading(false);
    }
    checkAuth();
  },[]);

  return (
    <AuthContext.Provider
    value={{
      user,
      isAuth:!!user,
      isLoading,
      setUser,
    }}>
    {children}
    </AuthContext.Provider>
  )

}

export const useAuth = () => useContext(AuthContext);