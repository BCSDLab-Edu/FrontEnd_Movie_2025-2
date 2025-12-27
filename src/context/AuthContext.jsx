import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export default function AuthProvider({children}){
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const savedUser = localStorage.getItem("currentUserEmail");

    if(savedUser){
      setIsLogin(true);
      setUser(savedUser);
    }
  },[]);

  const login = (email) =>{
    setIsLogin(true);
    setUser(email);
    localStorage.setItem("currentUserEmail", email);
  }

  const logout = ()=>{
    setIsLogin(false);
    setUser(null);
    localStorage.removeItem("currentUserEmail");
  }

  return(
    <AuthContext.Provider value={{
      isLogin,
      user,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  const context = useContext(AuthContext);
  if(!context){
    console.log("context에러");
  }
  return context;
}