import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./src/context/CartContext";
const ProtectedRoute = () => {

  const { isAuth, loading } = useContext(CartContext);
  // console.log(isAuth,"isAuth at protected route ")
  if (loading) return null;
  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};
export default ProtectedRoute;
