import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Api from "../Api";

const PrivateRoute = () => {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    Api.get("/user/checkAuth").then((res) => {
      setAuth(res.data.success);
    });
  }, []);

  if (auth === null) return null;

  return auth ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
