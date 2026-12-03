import { useState, type FC, type PropsWithChildren } from "react";
import { AuthContext } from "./AuthContext";
import { BASE_URL } from "../../constants/baseUrl";
import { ADMIN_EMAIL } from "../../constants/Admin";

const USERNAME_KEY = "username";
const TOKEN_KEY = "token";

const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const [username, setUsername] = useState<string | null>(
    localStorage.getItem(USERNAME_KEY)
  );
  const [token, setToken] = useState<string | null>(
    localStorage.getItem(TOKEN_KEY)
  );
  const [myOrders,setMyOrders] = useState<any[]>([])

  const isAuthenticated = !!token;
  // الصلاحية الحقيقية يتحقق منها السيرفر أيضا، هذا فقط لإظهار/إخفاء الواجهة
  const isAdmin =
    isAuthenticated && username?.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const login = (username: string, token: string) => {
    setUsername(username);
    setToken(token);
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(TOKEN_KEY, token);
  };

  const logout = () => {
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUsername(null);
    setToken(null);
  };
  const getMyOrders = async() =>{
      const response = await fetch(`${BASE_URL}/user/my-orders`,{
        method:"GET",
        headers:{
          Authorization: `Bearer ${token}`,
        },
      });
      if(!response.ok) return;
      const data = await response.json()
      setMyOrders(data);
  }

  return (
    <AuthContext.Provider
      value={{ username, token, isAuthenticated, isAdmin, myOrders, login, logout, getMyOrders }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
